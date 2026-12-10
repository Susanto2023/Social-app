import React, { useEffect, useState } from "react";
import {
  Search,
  Home,
  Bookmark,
  User,
  LogOut,
  Smile,
  Image as ImageIcon,
  ThumbsUp,
  MessageSquare,
  Share2,
  Trash2,
} from "lucide-react";
import { supabase, isSupabaseConfigured } from "./supabaseClient";

export default function App() {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({ fullName: "", email: "", password: "" });
  const [authLoading, setAuthLoading] = useState(false);

  const [currentTab, setCurrentTab] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [newPostText, setNewPostText] = useState("");
  const [useColorCard, setUseColorCard] = useState(false);
  const [openComments, setOpenComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});
  const [savedIds, setSavedIds] = useState([]);
  const [toastMsg, setToastMsg] = useState("");

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2500);
  };

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session?.user || !supabase) return;
    loadProfile(session.user);
    fetchPosts();
  }, [session]);

  const loadProfile = async (user) => {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (data) {
      setProfile(data);
    } else {
      const fallbackName = user.user_metadata?.full_name || user.email?.split("@")[0] || "ব্যবহারকারী";
      const { data: inserted } = await supabase
        .from("profiles")
        .upsert({ id: user.id, full_name: fallbackName })
        .select()
        .single();
      if (inserted) setProfile(inserted);
    }
  };

  const fetchPosts = async () => {
    setLoadingPosts(true);
    const { data, error } = await supabase
      .from("posts")
      .select(`
        id,
        content,
        banner_color,
        created_at,
        user_id,
        profiles ( full_name ),
        likes ( user_id ),
        comments ( id, content, created_at, profiles ( full_name ) )
      `)
      .order("created_at", { ascending: false });

    if (error) {
      showToast("পোস্ট লোড করতে সমস্যা হয়েছে");
    } else {
      setPosts(data || []);
    }
    setLoadingPosts(false);
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthLoading(true);

    if (authMode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email: authForm.email,
        password: authForm.password,
        options: { data: { full_name: authForm.fullName } },
      });
      if (error) {
        showToast(error.message);
      } else {
        if (data.user) {
          await supabase.from("profiles").upsert({
            id: data.user.id,
            full_name: authForm.fullName || "নতুন ব্যবহারকারী",
          });
        }
        showToast("অ্যাকাউন্ট তৈরি হয়েছে! ইমেইল যাচাই বা লগইন করুন।");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email: authForm.email,
        password: authForm.password,
      });
      if (error) showToast("ইমেইল বা পাসওয়ার্ড ভুল হয়েছে");
    }
    setAuthLoading(false);
  };

  const handlePublishPost = async () => {
    const content = newPostText.trim();
    if (!content || !session?.user) return showToast("কিছু লিখে পোস্ট করুন!");

    const { error } = await supabase.from("posts").insert({
      user_id: session.user.id,
      content,
      banner_color: useColorCard ? "from-[#1877F2] to-purple-600" : null,
    });

    if (error) {
      showToast("পোস্ট সেভ করা যায়নি");
    } else {
      setNewPostText("");
      setUseColorCard(false);
      showToast("আপনার পোস্ট প্রকাশিত হয়েছে!");
      fetchPosts();
    }
  };

  const handleDeletePost = async (postId) => {
    const { error } = await supabase.from("posts").delete().eq("id", postId);
    if (!error) {
      showToast("পোস্ট মুছে ফেলা হয়েছে");
      fetchPosts();
    }
  };

  const toggleLike = async (post) => {
    const userId = session?.user?.id;
    if (!userId) return;
    const alreadyLiked = post.likes?.some((l) => l.user_id === userId);

    if (alreadyLiked) {
      await supabase.from("likes").delete().match({ post_id: post.id, user_id: userId });
    } else {
      await supabase.from("likes").insert({ post_id: post.id, user_id: userId });
    }
    fetchPosts();
  };

  const submitComment = async (e, postId) => {
    e.preventDefault();
    const content = (commentInputs[postId] || "").trim();
    if (!content || !session?.user) return;

    const { error } = await supabase.from("comments").insert({
      post_id: postId,
      user_id: session.user.id,
      content,
    });

    if (!error) {
      setCommentInputs((prev) => ({ ...prev, [postId]: "" }));
      setOpenComments((prev) => ({ ...prev, [postId]: true }));
      fetchPosts();
    }
  };

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? "সংরক্ষণ থেকে সরানো হয়েছে" : "পোস্টটি সংরক্ষণ করা হয়েছে");
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f0f2f5] p-4">
        <div className="max-w-md rounded-2xl bg-white p-6 text-center shadow-md">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#1877F2] text-2xl font-extrabold text-white">f</div>
          <h1 className="text-xl font-bold text-slate-900">Supabase সেটআপ প্রয়োজন</h1>
          <p className="mt-2 text-sm text-slate-600">
            Netlify-এর <strong>Environment variables</strong>-এ <code>VITE_SUPABASE_URL</code> এবং <code>VITE_SUPABASE_ANON_KEY</code> যোগ করে পুনরায় ডিপ্লয় করুন।
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f0f2f5] p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-md">
          <div className="text-center">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1877F2] text-2xl font-extrabold text-white">f</span>
            <h1 className="mt-3 text-2xl font-bold text-[#1877F2]">SocialBook</h1>
            <p className="mt-1 text-xs text-slate-500">
              {authMode === "login" ? "আপনার অ্যাকাউন্টে লগইন করুন" : "নতুন অ্যাকাউন্ট তৈরি করুন"}
            </p>
          </div>

          <form onSubmit={handleAuthSubmit} className="mt-6 space-y-3">
            {authMode === "signup" && (
              <input
                type="text"
                placeholder="আপনার পুরো নাম"
                value={authForm.fullName}
                onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1877F2] focus:outline-none"
                required
              />
            )}
            <input
              type="email"
              placeholder="ইমেইল ঠিকানা"
              value={authForm.email}
              onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1877F2] focus:outline-none"
              required
            />
            <input
              type="password"
              placeholder="পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)"
              value={authForm.password}
              onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#1877F2] focus:outline-none"
              required
              minLength={6}
            />
            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-lg bg-[#1877F2] py-2.5 text-sm font-bold text-white transition hover:bg-[#166fe5] disabled:opacity-60"
            >
              {authLoading ? "অপেক্ষা করুন..." : authMode === "login" ? "লগইন করুন" : "সাইন-আপ করুন"}
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")}
              className="text-xs font-semibold text-[#1877F2] hover:underline"
            >
              {authMode === "login" ? "নতুন অ্যাকাউন্ট খুলতে চান? সাইন-আপ করুন" : "আগে থেকেই অ্যাকাউন্ট আছে? লগইন করুন"}
            </button>
          </div>
        </div>
        {toastMsg && (
          <div className="fixed bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2 text-xs text-white shadow-lg">
            {toastMsg}
          </div>
        )}
      </div>
    );
  }

  const userName = profile?.full_name || "ব্যবহারকারী";
  const userInitial = userName[0] || "ব";
  const q = searchQuery.trim().toLowerCase();
  const visiblePosts = (currentTab === "saved"
    ? posts.filter((p) => savedIds.includes(p.id))
    : currentTab === "profile"
    ? posts.filter((p) => p.user_id === session.user.id)
    : posts
  ).filter((p) =>
    !q ? true : p.content.toLowerCase().includes(q) || (p.profiles?.full_name || "").toLowerCase().includes(q)
  );

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-slate-900 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-3 sm:px-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setCurrentTab("home")}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1877F2] text-2xl font-extrabold text-white"
            >
              f
            </button>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="খুঁজুন..."
                className="w-36 rounded-full bg-[#f0f2f5] py-2 pl-9 pr-3 text-sm focus:outline-none sm:w-56"
              />
            </div>
          </div>

          <nav className="flex items-center gap-1">
            {[
              { id: "home", icon: Home },
              { id: "saved", icon: Bookmark },
              { id: "profile", icon: User },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentTab(item.id)}
                  className={`flex h-12 w-14 items-center justify-center border-b-2 sm:w-20 ${
                    currentTab === item.id ? "border-[#1877F2] text-[#1877F2]" : "border-transparent text-slate-500"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => supabase.auth.signOut()}
            className="flex items-center gap-1.5 rounded-full bg-[#e4e6eb] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#d8dadf]"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">লগআউট</span>
          </button>
        </div>
      </header>

      {/* Main Feed */}
      <main className="mx-auto max-w-xl px-2 py-4 sm:px-4">
        {currentTab === "profile" && (
          <div className="mb-4 overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="h-32 bg-gradient-to-r from-[#1877F2] to-indigo-600" />
            <div className="px-5 pb-5">
              <div className="-mt-10 flex items-end gap-4">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-[#1877F2] text-2xl font-extrabold text-white shadow">
                  {userInitial}
                </span>
                <div className="pb-1">
                  <h2 className="text-lg font-bold text-slate-900">{userName}</h2>
                  <p className="text-xs text-slate-500">{session.user.email}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentTab === "home" && (
          <div className="mb-4 rounded-xl bg-white p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1877F2] text-sm font-bold text-white">
                {userInitial}
              </span>
              <textarea
                rows="2"
                value={newPostText}
                onChange={(e) => setNewPostText(e.target.value)}
                placeholder={`${userName}, আপনার মনে কী আছে?`}
                className="w-full resize-none rounded-2xl bg-[#f0f2f5] px-4 py-2.5 text-sm focus:outline-none"
              />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setNewPostText((t) => (t ? `${t} 😊` : "😊 ভালো লাগছে!"))}
                  className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  <Smile className="h-4 w-4 text-amber-500" /> অনুভূতি
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUseColorCard((v) => !v);
                    showToast(!useColorCard ? "রঙিন কার্ড চালু হয়েছে" : "সাধারণ মোড");
                  }}
                  className="flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  <ImageIcon className="h-4 w-4 text-emerald-500" /> রঙিন কার্ড
                </button>
              </div>
              <button
                type="button"
                onClick={handlePublishPost}
                className="rounded-lg bg-[#1877F2] px-5 py-1.5 text-sm font-semibold text-white hover:bg-[#166fe5]"
              >
                পোস্ট করুন
              </button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {loadingPosts ? (
            <div className="rounded-xl bg-white p-8 text-center text-sm text-slate-500 shadow-sm">লোড হচ্ছে...</div>
          ) : visiblePosts.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center text-sm text-slate-500 shadow-sm">কোনো পোস্ট পাওয়া যায়নি।</div>
          ) : (
            visiblePosts.map((post) => {
              const authorName = post.profiles?.full_name || "ব্যবহারকারী";
              const liked = post.likes?.some((l) => l.user_id === session.user.id);
              const isMine = post.user_id === session.user.id;
              const isSaved = savedIds.includes(post.id);
              const showComments = Boolean(openComments[post.id]);

              return (
                <article key={post.id} className="rounded-xl bg-white shadow-sm">
                  <div className="flex items-center justify-between p-4 pb-2">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1877F2] text-sm font-bold text-white">
                        {authorName[0]}
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{authorName}</h4>
                        <p className="text-xs text-slate-500">
                          {new Date(post.created_at).toLocaleDateString("bn-BD")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => toggleSave(post.id)}
                        className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <Bookmark className={`h-4 w-4 ${isSaved ? "fill-[#1877F2] text-[#1877F2]" : ""}`} />
                      </button>
                      {isMine && (
                        <button
                          type="button"
                          onClick={() => handleDeletePost(post.id)}
                          className="rounded-full p-2 text-rose-500 hover:bg-rose-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="px-4 py-2 text-sm leading-relaxed text-slate-800">{post.content}</p>

                  {post.banner_color && (
                    <div className={`mx-4 my-2 flex h-40 items-center justify-center rounded-xl bg-gradient-to-r ${post.banner_color} p-4 text-center text-xl font-bold text-white`}>
                      {post.content}
                    </div>
                  )}

                  <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2 text-xs text-slate-500">
                    <span>👍 {post.likes?.length || 0} জন পছন্দ করেছেন</span>
                    <span>{post.comments?.length || 0}টি কমেন্ট</span>
                  </div>

                  <div className="grid grid-cols-3 gap-1 p-1.5">
                    <button
                      type="button"
                      onClick={() => toggleLike(post)}
                      className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold hover:bg-slate-100 ${
                        liked ? "text-[#1877F2]" : "text-slate-600"
                      }`}
                    >
                      <ThumbsUp className="h-4 w-4" /> লাইক
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpenComments((prev) => ({ ...prev, [post.id]: !prev[post.id] }))}
                      className="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                    >
                      <MessageSquare className="h-4 w-4" /> কমেন্ট
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast("পোস্ট লিংক কপি হয়েছে!")}
                      className="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                    >
                      <Share2 className="h-4 w-4" /> শেয়ার
                    </button>
                  </div>

                  {showComments && (
                    <div className="space-y-2 border-t border-slate-100 bg-slate-50/70 p-3">
                      {(post.comments || []).map((c) => (
                        <div key={c.id} className="rounded-2xl bg-[#f0f2f5] px-3 py-1.5 text-xs">
                          <span className="font-bold text-slate-900">{c.profiles?.full_name || "ব্যবহারকারী"}: </span>
                          <span className="text-slate-700">{c.content}</span>
                        </div>
                      ))}
                      <form onSubmit={(e) => submitComment(e, post.id)} className="flex gap-2 pt-1">
                        <input
                          type="text"
                          placeholder="কমেন্ট লিখুন..."
                          value={commentInputs[post.id] || ""}
                          onChange={(e) => setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))}
                          className="flex-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs focus:outline-none"
                          required
                        />
                        <button type="submit" className="rounded-full bg-[#1877F2] px-3 py-1.5 text-xs font-semibold text-white">
                          পাঠান
                        </button>
                      </form>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </main>

      {toastMsg && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white shadow-lg">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
