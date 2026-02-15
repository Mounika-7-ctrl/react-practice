import { useState } from "react";
import Header from "./components/Header";
import Card from "./components/Card";
import posts from "./posts.json";
import "./App.css";

function App() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Generate categories dynamically
  const categories = ["All", ...new Set(posts.map(post => post.category))];

  // Filter logic
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || post.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <Header />

      <h2>Blog Posts</h2>

      <div className="controls">
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="cards">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <Card
              key={post.id}
              title={post.title}
              description={post.description}
            />
          ))
        ) : (
          <p className="no-post">No posts found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
