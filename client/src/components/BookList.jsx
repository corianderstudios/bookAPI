import { FaRegTrashCan } from "react-icons/fa6";

export default function BookList({ searchTerm, bookData }) {
  const books = searchTerm
    ? bookData.filter((book) => searchTerm === book.genre)
    : bookData;

  return (
    <div classname="table-container">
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
          {books.map((book) => (
            <tr key={book.id} scope="row">
              <th>{book.title}</th>
              <td>{book.author}</td>
              <td>{book.genre}</td>
              <td>{book.published}</td>
              <td>
                <FaRegTrashCan />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
