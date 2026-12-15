import { createContext, useContext, useEffect, useState } from "react";

const PostsContext = createContext();

const SEED = [
  { id: 1, author: "Никита", title: "Study React for frontend", text: "Сегодня разбираю компоненты, props и useState. Конспекты — в профиле.", likes: 4, liked: false, reposts: 1, pinned: true, createdAt: Date.now() - 86400000, comments: [{ id: "c1", author: "Alex", text: "Отличный старт!" }] },
  { id: 2, author: "Alex", title: "Backend developers", text: "Кто хочет в бэкенд — собираю группу для пет-проекта.", likes: 7, liked: false, reposts: 2, pinned: false, createdAt: Date.now() - 43200000, comments: [] },
  { id: 3, author: "Michael", title: "Design system", text: "Собираю дизайн-систему: токены, компоненты, тёмная тема.", likes: 12, liked: false, reposts: 3, pinned: false, createdAt: Date.now() - 7200000, comments: [] },
];

function normalize(p) {
  return {
    id: p.id,
    author: p.author === "Nikita" ? "Никита" : (p.author || "Anon"),
    title: p.title || "", text: p.text || "",
    likes: Number(p.likes) || 0, liked: !!p.liked, reposts: Number(p.reposts) || 0,
    pinned: !!p.pinned, createdAt: p.createdAt || Date.now(),
    comments: Array.isArray(p.comments) ? p.comments : [],
  };
}
function load() {
  try {
    const saved = localStorage.getItem("posts");
    const arr = saved ? JSON.parse(saved) : SEED;
    return (Array.isArray(arr) ? arr : SEED).map(normalize);
  } catch { return SEED.map(normalize); }
}

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(load);
  useEffect(() => { localStorage.setItem("posts", JSON.stringify(posts)); }, [posts]);

  const likePost = id => setPosts(p => p.map(x => x.id === id ? { ...x, liked: !x.liked, likes: x.likes + (x.liked ? -1 : 1) } : x));
  const repost = id => setPosts(p => p.map(x => x.id === id ? { ...x, reposts: x.reposts + 1 } : x));
  const addComment = (id, author, text) => setPosts(p => p.map(x => x.id === id ? { ...x, comments: [...x.comments, { id: Date.now(), author, text }] } : x));
  const editPost = (id, title, text) => setPosts(p => p.map(x => x.id === id ? { ...x, title, text } : x));
  const togglePin = id => setPosts(prev => {
    const on = !prev.find(x => x.id === id)?.pinned;
    return prev.map(x => x.id === id ? { ...x, pinned: on } : (on ? { ...x, pinned: false } : x));
  });

  return <PostsContext.Provider value={{ posts, setPosts, likePost, repost, addComment, editPost, togglePin }}>{children}</PostsContext.Provider>;
}
export function usePosts() { return useContext(PostsContext); }