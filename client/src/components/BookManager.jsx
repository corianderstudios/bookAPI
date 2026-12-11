import { useQuery, useMutation } from "@apollo/client/react";
import { useState } from "react";

import { ADD_BOOK, GET_BOOKS } from "../gql-utils";

import BookForm from "./BookForm";
import StatusBanner from "./StatusBanner";

export default function BookManger() {
  const [searchTerm, setSearchTerm] = useState("");
  const [newBookFormData, setNewBookFormData] = useState({
    id: "",
    author: "",
    genre: "",
    published: "",
    title: "",
  });
  const { loading, error, data } = useQuery(GET_BOOKS);
  const [addBook, { loading: addingBook, error: addError }] = useMutation(
    ADD_BOOK,
    {
      refetchQueries: ["GetBooks"],
    },
  );

  const handleAddBook = ({ title, author, published, genre }) => {
    console.log({ title, author, published, genre });
    addBook({
      variables: {
        bookToAdd: {
          title,
          author,
          genre: genre ?? null,
          published: published ?? null,
        },
      },
    });
  };

  //   console.log(data.books);

  return (
    <main>
      {/* <BookSearch value={searchTerm} onChange={setSearchTerm} /> */}
      <BookForm handleAddBook={handleAddBook} />
      {/* <BookList searchTerm={searchTerm} /> */}

      {error && <StatusBanner status={error} message="An error has occured" />}
      {loading && <StatusBanner status={loading} message="Loading..." />}
    </main>
  );
}
