import { useState } from "react";
import Actions from "./Actions";
import { usePosts } from "../context/PostsContext";
import { useUser } from "../context/UserContext";

function Post({ post, onDelete }) {
  const { addComment, editPost } = usePosts();
  const { userName } = useUser();
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState("");
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [text, setText] = useState(post.text);

  function submitComment(e) { e.preventDefault(); if (!comment.trim()) return; addComment(post.id, userName, comment.trim()); setComment(""); }
  function saveEdit(e) { e.preventDefault(); if (!title.trim() || !text.trim()) return; editPost(post.id, title.trim(), text.trim()); setEditing(false); }

  return (
    <article className="post">
      {editing ? (
        <form className="post-form" onSubmit={saveEdit}>
          <input value={title} onChange={e => setTitle(e.target.value)} />
          <textarea value={text} onChange={e => setText(e.target.value)} />
          <div className="post-edit-actions">
            <button type="submit" className="btn-primary">Сохранить</button>
            <button type="button" onClick={() => setEditing(false)}>Отмена</button>
          </div>
        </form>
      ) : (
        <>
          <div className="post-head">
            <h2>{post.title}</h2>
            <div className="post-head-actions">
              <button className="edit-button" onClick={() => { setTitle(post.title); setText(post.text); setEditing(true); }}>Изменить</button>
              {onDelete && <button className="delete-button" onClick={() => onDelete(post.id)}>Удалить</button>}
            </div>
          </div>
          <p className="post-text">{post.text}</p>
        </>
      )}
      <p className="post-author">Автор: {post.author}</p>
      <Actions post={post} />
      <button className="comments-toggle" onClick={() => setShowComments(s => !s)}>💬 Комментарии ({post.comments.length})</button>
      {showComments && (
        <div className="comments">
          {post.comments.map(c => <div key={c.id} className="comment"><b>{c.author}</b><p>{c.text}</p></div>)}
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