import { useState } from "react";
import Actions from "./Actions";
import { usePosts } from "../context/PostsContext";
import { useUser } from "../context/UserContext";

function Post({ post, author, title, text, id, onDelete, onPin }) {
  const p = post || { id, author, title, text, likes: 0, liked: false, reposts: 0, pinned: false, comments: [] };
  const comments = Array.isArray(p.comments) ? p.comments : [];
  const { addComment, editPost } = usePosts();
  const { userName } = useUser();
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");
  const [editing, setEditing] = useState(false);
  const [t, setT] = useState(p.title);
  const [x, setX] = useState(p.text);

  function submitComment(e) { e.preventDefault(); if (!comment.trim()) return; addComment(p.id, userName, comment.trim()); setComment(""); }
  function saveEdit(e) { e.preventDefault(); if (!t.trim() || !x.trim()) return; editPost(p.id, t.trim(), x.trim()); setEditing(false); }

  return (
    <article className={`post${p.pinned ? " is-pinned" : ""}`}>
      {editing ? (
        <form className="post-form" onSubmit={saveEdit}>
          <input value={t} onChange={e => setT(e.target.value)} />
          <textarea value={x} onChange={e => setX(e.target.value)} />
          <div className="post-edit-actions">
            <button type="submit" className="btn-primary">Сохранить</button>
            <button type="button" onClick={() => setEditing(false)}>Отмена</button>
          </div>
        </form>
      ) : (
        <>
          <div className="post-head">
            <h2>{p.pinned && <span className="pinned-badge">📌 закреплено</span>}{p.title}</h2>
            <div className="post-head-actions">
              {onPin && <button className="pin-button" onClick={() => onPin(p.id)}>{p.pinned ? "Открепить" : "📌 Закрепить"}</button>}
              <button className="edit-button" onClick={() => { setT(p.title); setX(p.text); setEditing(true); }}>Изменить</button>
              {onDelete && <button className="delete-button" onClick={() => onDelete(p.id)}>Удалить</button>}
            </div>
          </div>
          <p className="post-text">{p.text}</p>
        </>
      )}
      <p className="post-author">Автор: {p.author}</p>
      <Actions post={p} />
      <button className="comments-toggle" onClick={() => setShowComments(s => !s)}>💬 Комментарии ({comments.length})</button>
      {showComments && (
        <div className="comments">
          {comments.map(c => <div key={c.id} className="comment"><b>{c.author}</b><p>{c.text}</p></div>)}
          <form className="comment-form" onSubmit={submitComment}>
            <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Написать комментарий…" />
            <button type="submit">→</button>
          </form>
        </div>
      )}
    </article>
  );
}
export default Post;