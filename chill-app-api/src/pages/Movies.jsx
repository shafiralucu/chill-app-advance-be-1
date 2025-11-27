// src/pages/Movies.jsx
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Movies() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState({
    search: "",
    genre: "",
    sortBy: "",
    order: "desc",
  });

  const load = async () => {
    const p = new URLSearchParams();
    if (q.search) p.append("search", q.search);
    if (q.genre) p.append("genre", q.genre);
    if (q.sortBy) {
      p.append("sortBy", q.sortBy);
      p.append("order", q.order);
    }

    try {
      // ✅ use /movies (this endpoint exists)
      const { data } = await api.get(`/movies?${p.toString()}`);
      // ✅ make sure we always have an array
      setList(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load movies", err);
      setList([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (field) => (e) =>
    setQ((prev) => ({ ...prev, [field]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    load();
  };

  return (
    <div className="page-wrap">
      <h2 className="page-title">Movies</h2>

      {/* Filter Bar */}
      <form onSubmit={submit} className="form-grid" style={{ marginBottom: 16 }}>
        <input
          placeholder="Search title..."
          value={q.search}
          onChange={handleChange("search")}
        />
        <input
          placeholder="Genre"
          value={q.genre}
          onChange={handleChange("genre")}
        />
        <select value={q.sortBy} onChange={handleChange("sortBy")}>
          <option value="">Sort by</option>
          <option value="release_year">Year</option>
          <option value="rating">Rating</option>
          <option value="title">Title</option>
        </select>
        <select value={q.order} onChange={handleChange("order")}>
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
        <button className="btn-primary">Apply</button>
      </form>

      {/* Movie Grid */}
      <div className="card-grid">
        {list.length === 0 && (
          <p className="text-muted">No movies yet. Try adding one!</p>
        )}

        {list.map((m) => (
          <div key={m.id} className="card">
            {m.poster_url && (
              <img src={m.poster_url} className="card-cover" alt={m.title} />
            )}
            <div className="card-body">
              <h4 className="card-title">{m.title}</h4>
              <div className="meta">Year: {m.release_year ?? "-"}</div>
              <div className="meta">Rating: {m.rating ?? "-"}</div>
              <div className="meta">
                Duration: {m.duration_min ?? "-"} min
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
