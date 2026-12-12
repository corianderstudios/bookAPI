import { useQuery } from "@apollo/client/react";
import { useState } from "react";

import { GET_BOOKS } from "../gql-utils";

import BookForm from "./BookForm";
import BookList from "./BookList";

export default function BookManger() {
  const [searchTerm, setSearchTerm] = useState("");
  const { loading, error, data } = useQuery(GET_BOOKS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;

  console.log(data.books);

  return (
    <main>
      {/* <BookSearch value={searchTerm} onChange={setSearchTerm} /> */}
      <BookForm />
      <BookList searchTerm={searchTerm} bookData={data.books} />
    </main>
  );
}
