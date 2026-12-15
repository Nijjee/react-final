import { usePosts } from "../context/PostsContext";

function Actions({ post }) {
  const { likePost, repost } = usePosts();
  const p = post || { id: 0, likes: 0, reposts: 0, liked: false };
  return (
    <div className="actions">
      <button className={p.liked ? "liked" : ""} onClick={() => likePost(p.id)}>♥ {p.likes}</button>
      <button onClick={() => repost(p.id)}>🔁 {p.reposts}</button>
    </div>
  );
}
export default Actions;