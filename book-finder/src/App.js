import React, { useState } from "react";
import "./App.css"; // import CSS file

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`
      );
      const data = await res.json();

      const results = data.docs.slice(0, 12).map((book) => ({
        key: book.key,
        title: book.title,
        author: book.author_name ? book.author_name.join(", ") : "Unknown",
        year: book.first_publish_year || "N/A",
        cover: book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
          : null,
      }));

      setBooks(results);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h1 className="title">📚 Book Finder</h1>

      {/* Search Bar */}
      <form onSubmit={searchBooks} className="search-form">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search books by title..."
          className="search-input"
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      {loading && <p className="loading">Loading...</p>}

      {/* Book Results */}
      <div className="book-grid">
        {books.map((book) => (
          <div key={book.key} className="book-card">
            {book.cover && (
              <img src={book.cover} alt={book.title} className="book-cover" />
            )}
            <h2 className="book-title">{book.title}</h2>
            <p className="book-info">Author: {book.author}</p>
            <p className="book-info">Year: {book.year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
