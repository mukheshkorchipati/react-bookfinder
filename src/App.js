import React, { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!title) {
      setError("Please type a book name");
      return;
    }
    setError("");
    try {
      const res = await fetch(`https://openlibrary.org/search.json?title=${title}`);
      const data = await res.json();
      setBooks(data.docs.slice(0, 8)); // few results only
    } catch (e) {
      setError("Something went wrong");
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>Book Finder</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter book title"
        style={{ padding: 6, width: "70%", marginRight: 5 }}
      />
      <button onClick={handleSearch}>Search</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div style={{ marginTop: 15 }}>
        {books.map((b, i) => (
          <div key={i} style={{ marginBottom: 10, borderBottom: "1px solid #ccc" }}>
            <p><b>{b.title}</b></p>
            <p>{b.author_name ? b.author_name[0] : "Unknown author"}</p>
            {b.cover_i && (
              <img
                src={`https://covers.openlibrary.org/b/id/${b.cover_i}-S.jpg`}
                alt="cover"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;