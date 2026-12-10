import React, { useState } from "react";
import {
  Search,
  Home,
  Users,
  Bookmark,
  Bell,
  MessageCircle,
  User,
  Newspaper,
  Plus,
  Smile,
  Image as ImageIcon,
  ThumbsUp,
  MessageSquare,
  Share2,
  X,
  Send,
} from "lucide-react";

const INITIAL_POSTS = [
  {
    id: 1,
    author: "সাদিয়া রহমান",
    avatar: "স",
    avatarColor: "bg-emerald-600",
    time: "১৫ মিনিট আগে",
    text: "আজ বিকেলে বৃষ্টির পর আকাশটা অসম্ভব সুন্দর ছিল! সবাই কেমন আছেন?",
    banner: "from-sky-400 to-indigo-500",
    bannerText: "শুভ সন্ধ্যা 🌧️✨",
    likes: 42,
    liked: false,
    shares: 5,
    saved: false,
    showComments: false,
    comments: [
      { author: "রাফি হাসান", text: "অসাধারণ দৃশ্য!" },
      { author: "মিতা করিম", text: "ভালো আছি আপু, তুমি কেমন আছো?" },
    ],
  },
  {
    id: 2,
    author: "রাফি হাসান",
    avatar: "রা",
    avatarColor: "bg-amber-600",
    time: "২ ঘণ্টা আগে",
    text: "React আর Tailwind CSS দিয়ে নতুন একটি প্রজেক্ট শুরু করলাম। ফ্রন্টএন্ড ডেভেলপমেন্ট আসলেই দারুণ মজার!",
    banner: null,
    bannerText: "",
    likes: 28,
    liked: true,
    shares: 3,
    saved: true,
    showComments: false,
    comments: [{ author: "তানভীর আহমেদ", text: "শুভকামনা রইলো ভাই!" }],
  },
  {
    id: 3,
    author: "তানভীর আহমেদ",
    avatar: "ত",
    avatarColor: "bg-[#1877F2]",
    time: "গতকাল",
    text: "নতুন ওয়েব অ্যাপের ডিজাইন শেষ করলাম। এখন Vercel-এ ডিপ্লয় করার পালা!",
    banner: null,
    bannerText: "",
    likes: 64,
    liked: false,
    shares: 9,
    saved: false,
    showComments: false,
    comments: [],
  },
];

const STORIES = [
  { author: "সাদিয়া রহমান", avatar: "স", time: "১ ঘণ্টা আগে", text: "চা আর বৃষ্টির বিকেল ☕🌧️", bg: "from-emerald-500 to-teal-700", textCol: "text-emerald-700" },
  { author: "রাফি হাসান", avatar: "রা", time: "৩ ঘণ্টা আগে", text: "নতুন কোডিং সেটআপ 💻🔥", bg: "from-amber-500 to-orange-600", textCol: "text-orange-700" },
  { author: "মিতা করিম", avatar: "মি", time: "৫ ঘণ্টা আগে", text: "বইমেলায় দারুণ সময় কাটলো 📚", bg: "from-violet-500 to-purple-700", textCol: "text-purple-700" },
  { author: "নাফিস ইসলাম", avatar: "না", time: "৮ ঘণ্টা আগে", text: "আজকের ক্রিকেট ম্যাচ জমজমাট! 🏏", bg: "from-sky-500 to-blue-700", textCol: "text-blue-700" },
];

export default function App() {
  const [currentTab, setCurrentTab] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [newPostText, setNewPostText] = useState("");
  const [useColorCard, setUseColorCard] = useState(false);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [commentInputs, setCommentInputs] = useState({});
  const [requests, setRequests] = useState([
    { id: 101, name: "মেহেদী হাসান", mutual: "১২ জন কমন বন্ধু", avatar: "মে", color: "bg-indigo-600" },
    { id: 102, name: "নুসরাত জাহান", mutual: "৫ জন কমন বন্ধু", avatar: "নু", color: "bg-rose-600" },
  ]);
  const [friends, setFriends] = useState([
    { name: "সাদিয়া রহমান", avatar: "স", color: "bg-emerald-600", online: true },
    { name: "রাফি হাসান", avatar: "রা", color: "bg-amber-600", online: true },
    { name: "মিতা করিম", avatar: "মি", color: "bg-purple-600", online: true },
    { name: "নাফিস ইসলাম", avatar: "না", color: "bg-sky-600", online: false },
  ]);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "সাদিয়া রহমান আপনার পোস্টে লাইক দিয়েছেন।", time: "৫ মিনিট আগে", unread: true },
    { id: 2, text: "রাফি হাসান আপনার পোস্টে কমেন্ট করেছেন।", time: "৩০ মিনিট আগে", unread: true },
    { id: 3, text: "মেহেদী হাসান আপনাকে বন্ধুত্বের অনুরোধ পাঠিয়েছেন।", time: "১ ঘণ্টা আগে", unread: true },
  ]);
  const [activeStory, setActiveStory] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeChatUser, setActiveChatUser] = useState("সাদিয়া রহমান");
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState({
    "সাদিয়া রহমান": [{ from: "them", text: "হ্যালো তানভীর! নতুন প্রজেক্টের কী অবস্থা?" }],
    "রাফি হাসান": [{ from: "them", text: "ভাই, Tailwind-এর কোডটা দারুণ হয়েছে!" }],
    "মিতা করিম": [{ from: "them", text: "কেমন আছো?" }],
  });
  const [toastMsg, setToastMsg] = useState("");

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2200);
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handlePublishPost = () => {
    const text = newPostText.trim();
    if (!text) return showToast("কিছু লিখে পোস্ট করুন!");
    setPosts((prev) => [
      {
        id: Date.now(),
        author: "তানভীর আহমেদ",
        avatar: "ত",
        avatarColor: "bg-[#1877F2]",
        time: "এইমাত্র",
        text,
        banner: useColorCard ? "from-[#1877F2] to-purple-600" : null,
        bannerText: useColorCard ? text : "",
        likes: 0,
        liked: false,
        shares: 0,
        saved: false,
        showComments: false,
        comments: [],
      },
      ...prev,
    ]);
    setNewPostText("");
    setUseColorCard(false);
    showToast("আপনার পোস্ট প্রকাশিত হয়েছে!");
  };

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
      )
    );
  };

  const toggleComments = (id) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, showComments: !p.showComments } : p)));
  };

  const handleShare = (id) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, shares: p.shares + 1 } : p)));
    showToast("পোস্টটি শেয়ার করা হয়েছে!");
  };

  const toggleSave = (id) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        showToast(!p.saved ? "পোস্টটি সংরক্ষণ করা হয়েছে" : "সংরক্ষণ থেকে সরানো হয়েছে");
        return { ...p, saved: !p.saved };
      })
    );
  };

  const submitComment = (e, id) => {
    e.preventDefault();
    const text = (commentInputs[id] || "").trim();
    if (!text) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, showComments: true, comments: [...p.comments, { author: "তানভীর আহমেদ", text }] }
          : p
      )
    );
    setCommentInputs((prev) => ({ ...prev, [id]: "" }));
  };

  const handleRequest = (id, confirm) => {
    const req = requests.find((r) => r.id === id);
    setRequests((prev) => prev.filter((r) => r.id !== id));
    if (confirm && req) {
      setFriends((prev) => [{ name: req.name, avatar: req.avatar, color: req.color, online: true }, ...prev]);
      showToast(`${req.name} এখন আপনার বন্ধু!`);
    }
  };

  const openChatWith = (name) => {
    setActiveChatUser(name);
    setChatOpen(true);
  };

  const sendChatMessage = (e) => {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    setChatHistory((prev) => ({
      ...prev,
      [activeChatUser]: [...(prev[activeChatUser] || []), { from: "me", text }],
    }));
    setChatInput("");
  };

  const q = searchQuery.trim().toLowerCase();
  const feedPosts = q
    ? posts.filter((p) => p.text.toLowerCase().includes(q) || p.author.toLowerCase().includes(q))
    : posts;
  const savedPosts = posts.filter((p) => p.saved);
  const myPosts = posts.filter((p) => p.author === "তানভীর আহমেদ");

  const renderPostCard = (post) => (
    <article key={post.id} className="rounded-xl bg-white shadow-sm">
      <div className="flex items-center justify-between p-4 pb-2">
        <div className="flex items-center gap-3">
          <span className={`flex h-10 w-10 items-center justify-center rounded-full ${post.avatarColor} text-sm font-bold text-white`}>
            {post.avatar}
          </span>
          <div>
            <h4 className="text-sm font-bold text-slate-900">{post.author}</h4>
            <p className="text-xs text-slate-500">{post.time} • 🌍</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => toggleSave(post.id)}
          className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100"
          title="সংরক্ষণ করুন"
        >
          <Bookmark className={`h-4 w-4 ${post.saved ? "fill-[#1877F2] text-[#1877F2]" : ""}`} />
        </button>
      </div>

      <p className="px-4 py-2 text-sm leading-relaxed text-slate-800">{post.text}</p>

      {post.banner && (
        <div className={`mx-4 my-2 flex h-44 items-center justify-center rounded-xl bg-gradient-to-r ${post.banner} p-4 text-center text-2xl font-bold text-white shadow-inner`}>
          {post.bannerText}
        </div>
      )}

      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2 text-xs text-slate-500">
        <span>👍 {post.likes} জন পছন্দ করেছেন</span>
        <span>{post.comments.length}টি কমেন্ট • {post.shares}টি শেয়ার</span>
      </div>

      <div className="grid grid-cols-3 gap-1 p-1.5">
        <button
          type="button"
          onClick={() => toggleLike(post.id)}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition hover:bg-slate-100 ${
            post.liked ? "text-[#1877F2]" : "text-slate-600"
          }`}
        >
          <ThumbsUp className="h-4 w-4" /> লাইক
        </button>
        <button
          type="button"
          onClick={() => toggleComments(post.id)}
          className="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          <MessageSquare className="h-4 w-4" /> কমেন্ট
        </button>
        <button
          type="button"
          onClick={() => handleShare(post.id)}
          className="flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
        >
          <Share2 className="h-4 w-4" /> শেয়ার
        </button>
      </div>

      {post.showComments && (
        <div className="space-y-2.5 border-t border-slate-100 bg-slate-50/60 p-3">
          {post.comments.map((c, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-300 text-[11px] font-bold text-slate-700">
                {c.author[0]}
              </span>
              <div className="rounded-2xl bg-[#f0f2f5] px-3 py-1.5 text-xs">
                <span className="font-bold text-slate-900">{c.author}</span>
                <p className="text-slate-700">{c.text}</p>
              </div>
            </div>
          ))}
          <form onSubmit={(e) => submitComment(e, post.id)} className="flex items-center gap-2 pt-1">
            <input
              type="text"
              placeholder="একটি কমেন্ট লিখুন..."
              value={commentInputs[post.id] || ""}
              onChange={(e) => setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))}
              className="flex-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs focus:border-[#1877F2] focus:outline-none"
              required
            />
            <button type="submit" className="rounded-full bg-[#1877F2] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#166fe5]">
              পাঠান
            </button>
          </form>
        </div>
      )}
    </article>
  );

  return (
    <div className="min-h-screen bg-[#f0f2f5] text-slate-900 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-3 sm:px-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setCurrentTab("home")}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1877F2] text-2xl font-extrabold text-white shadow-sm"
            >
              f
            </button>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (currentTab !== "home") setCurrentTab("home");
                }}
                placeholder="SocialBook-এ খুঁজুন..."
                className="w-36 rounded-full bg-[#f0f2f5] py-2 pl-9 pr-3 text-sm text-slate-800 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/30 sm:w-56 md:w-64"
              />
            </div>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {[
              { id: "home", icon: Home, label: "হোম" },
              { id: "friends", icon: Users, label: "বন্ধুরা" },
              { id: "saved", icon: Bookmark, label: "সংরক্ষিত" },
              { id: "notifications", icon: Bell, label: "নোটিফিকেশন", badge: unreadCount },
            ].map((item) => {
              const Icon = item.icon;
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentTab(item.id)}
                  title={item.label}
                  className={`relative flex h-12 w-24 items-center justify-center border-b-2 transition ${
                    active ? "border-[#1877F2] text-[#1877F2]" : "rounded-lg border-transparent text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                  {item.badge > 0 && (
                    <span className="absolute right-6 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e4e6eb] text-slate-700 transition hover:bg-[#d8dadf]"
              title="মেসেঞ্জার"
            >
              <MessageCircle className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setCurrentTab("profile")}
              className="flex items-center gap-2 rounded-full bg-[#e4e6eb]/60 py-1 pl-1 pr-3 text-sm font-semibold text-slate-800 transition hover:bg-[#e4e6eb]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2] text-xs font-bold text-white">ত</span>
              <span className="hidden sm:inline">তানভীর</span>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="flex items-center justify-around border-t border-slate-200 bg-white py-1 md:hidden">
          {[
            { id: "home", icon: Home },
            { id: "friends", icon: Users },
            { id: "saved", icon: Bookmark },
            { id: "notifications", icon: Bell, dot: unreadCount > 0 },
            { id: "profile", icon: User },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentTab(item.id)}
                className={`relative flex flex-1 justify-center py-2 ${currentTab === item.id ? "text-[#1877F2]" : "text-slate-500"}`}
              >
                <Icon className="h-5 w-5" />
                {item.dot && <span className="absolute right-1/3 top-1.5 h-2 w-2 rounded-full bg-rose-500" />}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main 3-Column Layout */}
      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-2 py-4 sm:px-4 lg:grid-cols-12">
        {/* Left Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-20 space-y-1">
            <button type="button" onClick={() => setCurrentTab("profile")} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-slate-800 hover:bg-slate-200/70">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1877F2] text-sm font-bold text-white">ত</span>
              <span>তানভীর আহমেদ</span>
            </button>
            <button type="button" onClick={() => setCurrentTab("friends")} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-200/70">
              <Users className="h-6 w-6 text-[#1877F2]" />
              <span>বন্ধুরা</span>
            </button>
            <button type="button" onClick={() => setCurrentTab("saved")} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-200/70">
              <Bookmark className="h-6 w-6 text-purple-600" />
              <span>সংরক্ষিত পোস্ট</span>
            </button>
            <button type="button" onClick={() => setCurrentTab("notifications")} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-200/70">
              <Bell className="h-6 w-6 text-amber-500" />
              <span>নোটিফিকেশন</span>
            </button>
            <button type="button" onClick={() => setCurrentTab("home")} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-200/70">
              <Newspaper className="h-6 w-6 text-emerald-600" />
              <span>নিউজ ফিড</span>
            </button>
          </div>
        </aside>

        {/* Center Feed */}
        <section className="mx-auto w-full max-w-xl lg:col-span-6">
          {currentTab === "home" && (
            <div className="space-y-4">
              {/* Stories */}
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setActiveStory({ author: "তানভীর আহমেদ", avatar: "ত", time: "এইমাত্র", text: "আমার আজকের স্টোরি ✨" })}
                  className="relative flex h-44 w-28 shrink-0 flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:brightness-95"
                >
                  <div className="flex h-28 w-full items-center justify-center bg-gradient-to-br from-[#1877F2] to-indigo-600 text-2xl font-bold text-white">ত</div>
                  <div className="relative flex flex-1 items-end justify-center p-2 text-center">
                    <span className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-[#1877F2] text-white">
                      <Plus className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-semibold text-slate-800">স্টোরি যোগ করুন</span>
                  </div>
                </button>
                {STORIES.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveStory(s)}
                    className={`relative h-44 w-28 shrink-0 overflow-hidden rounded-xl bg-gradient-to-b ${s.bg} p-2.5 text-left text-white shadow-sm transition hover:scale-[1.02]`}
                  >
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#1877F2] bg-white text-xs font-bold ${s.textCol}`}>
                      {s.avatar}
                    </span>
                    <p className="mt-20 text-xs font-semibold leading-tight drop-shadow">{s.author}</p>
                  </button>
                ))}
              </div>

              {/* Create Post */}
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1877F2] text-sm font-bold text-white">ত</span>
                  <textarea
                    rows="2"
                    value={newPostText}
                    onChange={(e) => setNewPostText(e.target.value)}
                    placeholder="তানভীর, আপনার মনে কী আছে?"
                    className="w-full resize-none rounded-2xl bg-[#f0f2f5] px-4 py-2.5 text-sm text-slate-800 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1877F2]/30"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setNewPostText((t) => (t ? `${t} 😊 ভালো লাগছে!` : "😊 ভালো লাগছে!"))}
                      className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                    >
                      <Smile className="h-4 w-4 text-amber-500" /> অনুভূতি
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setUseColorCard((v) => !v);
                        showToast(!useColorCard ? "রঙিন ব্যাকগ্রাউন্ড কার্ড চালু হয়েছে" : "সাধারণ টেক্সট মোড চালু হয়েছে");
                      }}
                      className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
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

              {feedPosts.length === 0 ? (
                <div className="rounded-xl bg-white p-8 text-center text-sm text-slate-500 shadow-sm">কোনো পোস্ট পাওয়া যায়নি।</div>
              ) : (
                feedPosts.map(renderPostCard)
              )}
            </div>
          )}

          {currentTab === "friends" && (
            <div className="space-y-4">
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">বন্ধুত্বের অনুরোধ</h2>
                <div className="mt-3 space-y-3">
                  {requests.length === 0 ? (
                    <p className="text-xs text-slate-500">নতুন কোনো অনুরোধ নেই।</p>
                  ) : (
                    requests.map((r) => (
                      <div key={r.id} className="flex items-center gap-3">
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${r.color} text-xs font-bold text-white`}>{r.avatar}</span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-slate-900">{r.name}</p>
                          <p className="text-xs text-slate-500">{r.mutual}</p>
                          <div className="mt-1.5 flex gap-2">
                            <button type="button" onClick={() => handleRequest(r.id, true)} className="rounded-lg bg-[#1877F2] px-3 py-1 text-xs font-semibold text-white hover:bg-[#166fe5]">নিশ্চিত করুন</button>
                            <button type="button" onClick={() => handleRequest(r.id, false)} className="rounded-lg bg-[#e4e6eb] px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-[#d8dadf]">মুছুন</button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">আপনার বন্ধুরা</h2>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {friends.map((f, i) => (
                    <div key={i} className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                      <div className="flex items-center gap-3">
                        <span className={`flex h-10 w-10 items-center justify-center rounded-full ${f.color} text-xs font-bold text-white`}>{f.avatar}</span>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{f.name}</p>
                          <p className="text-xs text-slate-500">{f.online ? "অনলাইন" : "অফলাইন"}</p>
                        </div>
                      </div>
                      <button type="button" onClick={() => openChatWith(f.name)} className="rounded-lg bg-[#e4e6eb] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#d8dadf]">মেসেজ</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentTab === "saved" && (
            <div className="space-y-4">
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">সংরক্ষিত পোস্টসমূহ</h2>
                <p className="text-xs text-slate-500">পরে দেখার জন্য সেভ করা পোস্টগুলো এখানে থাকবে</p>
              </div>
              {savedPosts.length === 0 ? (
                <div className="rounded-xl bg-white p-8 text-center text-sm text-slate-500 shadow-sm">এখনো কোনো পোস্ট সংরক্ষণ করা হয়নি।</div>
              ) : (
                savedPosts.map(renderPostCard)
              )}
            </div>
          )}

          {currentTab === "notifications" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900">নোটিফিকেশন</h2>
                <button
                  type="button"
                  onClick={() => {
                    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
                    showToast("সব নোটিফিকেশন পড়া হয়েছে");
                  }}
                  className="text-xs font-semibold text-[#1877F2] hover:underline"
                >
                  সব পড়া হয়েছে চিহ্নিত করুন
                </button>
              </div>
              {notifications.map((n) => (
                <div key={n.id} className={`flex items-center justify-between rounded-xl ${n.unread ? "bg-blue-50" : "bg-white"} p-3.5 shadow-sm`}>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{n.text}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{n.time}</p>
                  </div>
                  {n.unread && <span className="h-2.5 w-2.5 rounded-full bg-[#1877F2]" />}
                </div>
              ))}
            </div>
          )}

          {currentTab === "profile" && (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-xl bg-white shadow-sm">
                <div className="h-36 bg-gradient-to-r from-[#1877F2] via-blue-600 to-indigo-600" />
                <div className="px-5 pb-5">
                  <div className="-mt-12 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
                    <div className="flex items-end gap-4">
                      <span className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[#1877F2] text-3xl font-extrabold text-white shadow">ত</span>
                      <div className="pb-1">
                        <h2 className="text-xl font-bold text-slate-900">তানভীর আহমেদ</h2>
                        <p className="text-xs text-slate-500">৩৪২ জন বন্ধু • ঢাকা, বাংলাদেশ</p>
                      </div>
                    </div>
                    <button type="button" onClick={() => setCurrentTab("home")} className="rounded-lg bg-[#e4e6eb] px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-[#d8dadf]">
                      ফিডে ফিরে যান
                    </button>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">ওয়েব ডেভেলপার | React ও Tailwind CSS নিয়ে কাজ করতে ভালোবাসি।</p>
                </div>
              </div>
              {myPosts.map(renderPostCard)}
            </div>
          )}
        </section>

        {/* Right Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-20 space-y-4">
            <div className="rounded-xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-700">বন্ধুত্বের অনুরোধ</h3>
                <button type="button" onClick={() => setCurrentTab("friends")} className="text-xs font-semibold text-[#1877F2] hover:underline">সব দেখুন</button>
              </div>
              <div className="mt-3 space-y-3">
                {requests.length === 0 ? (
                  <p className="text-xs text-slate-500">নতুন কোনো অনুরোধ নেই।</p>
                ) : (
                  requests.map((r) => (
                    <div key={r.id} className="flex items-center gap-3">
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${r.color} text-xs font-bold text-white`}>{r.avatar}</span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-900">{r.name}</p>
                        <p className="text-xs text-slate-500">{r.mutual}</p>
                        <div className="mt-1.5 flex gap-2">
                          <button type="button" onClick={() => handleRequest(r.id, true)} className="rounded-lg bg-[#1877F2] px-3 py-1 text-xs font-semibold text-white hover:bg-[#166fe5]">নিশ্চিত করুন</button>
                          <button type="button" onClick={() => handleRequest(r.id, false)} className="rounded-lg bg-[#e4e6eb] px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-[#d8dadf]">মুছুন</button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-xl bg-white p-4 shadow-sm">
              <h3 className="text-sm font-bold text-slate-700">সক্রিয় বন্ধুরা (চ্যাট করুন)</h3>
              <div className="mt-2 space-y-1">
                {friends.filter((f) => f.online).map((f, i) => (
                  <button key={i} type="button" onClick={() => openChatWith(f.name)} className="flex w-full items-center gap-3 rounded-lg p-2 text-left text-sm font-medium text-slate-800 hover:bg-slate-100">
                    <div className="relative">
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full ${f.color} text-xs font-bold text-white`}>{f.avatar}</span>
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                    </div>
                    <span>{f.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Story Modal */}
      {activeStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-gradient-to-b from-[#1877F2] to-indigo-800 p-6 text-white shadow-2xl">
            <button type="button" onClick={() => setActiveStory(null)} className="absolute right-3 top-3 rounded-full bg-black/30 p-1.5 text-white hover:bg-black/50">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-[#1877F2]">{activeStory.avatar}</span>
              <div>
                <p className="text-sm font-bold">{activeStory.author}</p>
                <p className="text-xs text-white/80">{activeStory.time}</p>
              </div>
            </div>
            <div className="my-20 text-center">
              <p className="text-xl font-bold leading-relaxed">{activeStory.text}</p>
            </div>
          </div>
        </div>
      )}

      {/* Mini Chat */}
      {chatOpen && (
        <div className="fixed bottom-0 right-3 z-50 w-80 overflow-hidden rounded-t-xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#1877F2] px-3 py-2.5 text-white">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="text-sm font-semibold">{activeChatUser}</span>
            </div>
            <button type="button" onClick={() => setChatOpen(false)} className="rounded p-1 hover:bg-white/20">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="h-56 space-y-2 overflow-y-auto bg-slate-50 p-3 text-xs">
            {(chatHistory[activeChatUser] || []).length === 0 ? (
              <p className="mt-16 text-center text-slate-400">কথোপকথন শুরু করুন</p>
            ) : (
              (chatHistory[activeChatUser] || []).map((m, i) => (
                <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                  <span className={`max-w-[80%] rounded-2xl px-3 py-1.5 ${m.from === "me" ? "bg-[#1877F2] text-white" : "bg-[#e4e6eb] text-slate-800"}`}>
                    {m.text}
                  </span>
                </div>
              ))
            )}
          </div>
          <form onSubmit={sendChatMessage} className="flex items-center gap-2 border-t border-slate-200 bg-white p-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="মেসেজ লিখুন..."
              className="flex-1 rounded-full bg-[#f0f2f5] px-3 py-1.5 text-xs focus:outline-none"
              required
            />
            <button type="submit" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2] text-white hover:bg-[#166fe5]">
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Toast */}
      {toastMsg && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white shadow-lg">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
