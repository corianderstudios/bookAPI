export default function BookList({ searchTerm, bookData }) {
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Title</th>
          <th scope="col">Author</th>
          <th scope="col">Genre</th>
          <th scope="col">Year</th>
        </tr>
      </thead>
      <tbody>
        {bookData.map((book) => (
          <tr key={book.id} scope="row">
            <th>{book.title}</th>
            <td>{book.author}</td>
            <td>{book.genre}</td>
            <td>{book.published}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
