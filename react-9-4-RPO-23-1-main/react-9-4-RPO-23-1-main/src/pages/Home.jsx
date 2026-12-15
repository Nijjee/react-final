import { useMemo, useState } from "react";
import Post from "../components/Post";
import { usePosts } from "../context/PostsContext";

function Home() {
  const { posts } = usePosts();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("new");

  const list = useMemo(() => {
    let l = posts.filter(p => (p.title + " " + p.text).toLowerCase().includes(query.trim().toLowerCase()));
    if (sort === "new") l = [...l].sort((a, b) => b.createdAt - a.createdAt);
    if (sort === "old") l = [...l].sort((a, b) => a.createdAt - b.createdAt);
    if (sort === "pop") l = [...l].sort((a, b) => b.likes - a.likes);
    return l;
  }, [posts, query, sort]);

  return (
    <section>
      <h1>Главная страница</h1>
      <div className="feed">
        <h2>Лента</h2>
        <div className="feed-tools">
          <input className="search-input" placeholder="Поиск постов…" value={query} onChange={e => setQuery(e.target.value)} />
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="new">Сначала новые</option>
            <option value="old">Сначала старые</option>
            <option value="pop">Популярные</option>
          </select>
        </div>
        {list.length > 0 ? list.map(p => <Post key={p.id} post={p} />) : <p className="empty-message">Ничего не найдено</p>}
      </div>
    </section>
  );
}
export default Home;