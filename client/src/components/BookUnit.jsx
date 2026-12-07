export default function BookUnit({ author, genre, published, title }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        <li>{author}</li>
        <li>{published}</li>
        <li>{genre}</li>
      </ul>
    </div>
  );
}
