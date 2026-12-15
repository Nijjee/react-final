import { createContext, useContext, useEffect, useState } from "react";

const PostsContext = createContext();

const SEED = [
  { id: 1, author: "Viktor", title: "Study React for frontend", text: "Сегодня разбираю компоненты, props и useState. Конспекты — в профиле.", likes: 4, liked: false, reposts: 1, createdAt: Date.now() - 86400000, comments: [{ id: "c1", author: "Alex", text: "Отличный старт!" }] },
  { id: 2, author: "Alex", title: "Backend developers", text: "Кто хочет в бэкенд — собираю группу для пет-проекта.", likes: 7, liked: false, reposts: 2, createdAt: Date.now() - 43200000, comments: [] },
  { id: 3, author: "Michael", title: "Design system", text: "Собираю дизайн-систему: токены, компоненты, тёмная тема.", likes: 12, liked: false, reposts: 3, createdAt: Date.now() - 7200000, comments: [{ id: "c2", author: "Maria", text: "Покажи макеты 🙌" }] },
];

function load() {
  try {
    const saved = localStorage.getItem("posts");
    const arr = saved ? JSON.parse(saved) : SEED;
    return arr.map(p => ({ likes: 0, liked: false, reposts: 0, comments: [], createdAt: Date.now(), ...p }));
  } catch { return SEED; }
}

export function PostsProvider({ children }) {
  const [posts, setPosts] = useState(load);
  useEffect(() => { localStorage.setItem("posts", JSON.stringify(posts)); }, [posts]);

  const likePost = id => setPosts(p => p.map(x => x.id === id ? { ...x, liked: !x.liked, likes: x.likes + (x.liked ? -1 : 1) } : x));
  const repost = id => setPosts(p => p.map(x => x.id === id ? { ...x, reposts: x.reposts + 1 } : x));
  const addComment = (id, author, text) => setPosts(p => p.map(x => x.id === id ? { ...x, comments: [...x.comments, { id: Date.now(), author, text }] } : x));
  const editPost = (id, title, text) => setPosts(p => p.map(x => x.id === id ? { ...x, title, text } : x));

  return <PostsContext.Provider value={{ posts, setPosts, likePost, repost, addComment, editPost }}>{children}</PostsContext.Provider>;
}
export function usePosts() { return useContext(PostsContext); }