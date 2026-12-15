import { useState } from "react";
import ProfileCard from "../components/ProfileCard";
import Post from "../components/Post";
import { usePosts } from "../context/PostsContext";
import { useUser } from "../context/UserContext";

function Profile() {
  const { posts, setPosts, togglePin } = usePosts();
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const { userName } = useUser();

  const mine = posts
    .filter(p => p.author === userName)
    .sort((a, b) => (Number(b.pinned) - Number(a.pinned)) || (b.createdAt - a.createdAt));
  const totalLikes = mine.reduce((s, p) => s + (Number(p.likes) || 0), 0);
  const totalComments = mine.reduce((s, p) => s + (Array.isArray(p.comments) ? p.comments.length : 0), 0);

  function addPost(e) {
    e.preventDefault();
    if (!title.trim() || !text.trim()) { setError("Заполните заголовок и текст"); return; }
    setPosts([...posts, { id: Date.now(), title, text, author: userName, likes: 0, liked: false, reposts: 0, pinned: false, comments: [], createdAt: Date.now() }]);
    setTitle(""); setText(""); setError("");
  }
  function deletePost(id) { setPosts(posts.filter(p => p.id !== id)); }
  function clearPosts() { setPosts(posts.filter(p => p.author !== userName)); }

  return (
    <section>
      <h1>Мой профиль</h1>
      <ProfileCard />
      <div className="feed">
        <h2>Мои публикации</h2>
        <div className="post-stats">
          <div><b>{mine.length}</b><span>постов</span></div>
          <div><b>{totalLikes}</b><span>лайков</span></div>
          <div><b>{totalComments}</b><span>комментариев</span></div>
        </div>
        <form className="post-form" onSubmit={addPost}>
          {error && <p className="form-error">{error}</p>}
          <input id="post-input" type="text" placeholder="Заголовок" value={title} onChange={e => setTitle(e.target.value)} />
          <textarea id="post-textarea" placeholder="текст для поста" value={text} onChange={e => setText(e.target.value)} />
          <button id="post-button" type="submit">Опубликовать</button>
        </form>
        <button className="clear-button" onClick={clearPosts}>Удалить все мои посты</button>
        {mine.length > 0 ? mine.map(p => <Post key={p.id} post={p} onDelete={deletePost} onPin={togglePin} />) : <p className="empty-message">Опубликуйте первый пост</p>}
      </div>
    </section>
  );
}
export default Profile;