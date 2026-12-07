import { useState } from "react";

export default function BookForm() {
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
  };

  return (
    <form>
      <label htmlFor="add-title">Title:</label>
      <input
        id="add-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <label htmlFor="add-author">Author:</label>
      <input
        id="add-author"
        type="text"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <label htmlFor="add-date">Published:</label>
      <input
        id="add-date"
        type="text"
        value={published}
        onChange={(e) => setPublished(e.target.value)}
      />
      <label htmlFor="add-genre">Genre:</label>
      <input
        id="add-genre"
        type="text"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />
      <button type="submit">Add</button>
    </form>
  );
}
