import { useState } from "react";

export default function BookForm({ handleAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [published, setPublished] = useState("");
  const [genre, setGenre] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setTitle("");
    setAuthor("");
    setPublished("");
    setGenre("");
    handleAddBook({ title, author, published, genre });
  };

  return (
    <div id="book-form-container">
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="add-title">Title*:</label>
          <input
            required
            id="add-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label htmlFor="add-author">Author*:</label>
          <input
            required
            id="add-author"
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label htmlFor="add-date">Published:</label>
          <input
            id="add-date"
            type="text"
            value={published}
            onChange={(e) => setPublished(e.target.value)}
          />
        </div>
        <div className="form-row">
          <label htmlFor="add-genre">Genre:</label>
          <input
            id="add-genre"
            type="text"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          />
        </div>
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
