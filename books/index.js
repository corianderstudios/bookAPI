import { addBook, editBook, deleteBook } from "./mutations/books.mutations.js";
import { listBooks, getBooks } from "./queries/books.queries.js";

export const typeDefs = `#grpahql
#OBJECTS TYPES
#This 'Book' type defines the queryable ields or every book in or data source.
type Book {
    id: ID!
    title: STRING!
    author: STRING!
    isbn: STRING
    genre: STRING
    published: Date
}
#INPUT TYPES
type BookToEdit {
    id: ID!
    title: STRING!
    author: STRING!
    isbn: STRING
    genre: STRING
    published: Date
}

type BooktoAdd {
    title: STRING!
    author: STRING!
    isbn: STRING
    genre: STRING
    published: Date
}

#QUERY TYPES
type Query {
    books: [Book],
    book(id: ID!): Book
}

type Mutation {
    addBook(bookToAdd: BooktoAdd!): Book,
    editBook(bookToEdit: BookToEdit!): Book,
    deleteBook(id: ID!):[Book]
}
`;

export const resolvers = {
  Query: {
    books: () => listBooks(),
    book: (_, { id }) => getBook(id),
  },
  Mutation: {
    addBook: (_, { bookToAdd }) => addBook(petToAdd),
    editBook: (_, { bookToEdit }) => editBook(petToEdit),
    deleteBook: (_, { id }) => deleteBook(id),
  },
};
