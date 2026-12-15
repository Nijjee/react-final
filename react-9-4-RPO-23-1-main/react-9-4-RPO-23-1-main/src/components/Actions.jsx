import { usePosts } from "../context/PostsContext";

function Actions({ post }) {
  const { likePost, repost } = usePosts();
  return (
    <div className="actions">
      <button className={post.liked ? "liked" : ""} onClick={() => likePost(post.id)}>♥ {post.likes}</button>
      <button onClick={() => repost(post.id)}>🔁 {post.reposts}</button>
    </div>
  );
}
export default Actions;