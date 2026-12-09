import { gql } from "@apollo/client";

export const GET_BOOKS = gql`
  query {
    books {
      author
      genre
      id
      published
      title
    }
  }
`;

export const ADD_BOOK = gql`
  mutation AddBook($bookToAdd: BookToAdd!) {
    addBook(bookToAdd: $bookToAdd) {
      id
      author
      genre
      published
      title
    }
  }
`;
