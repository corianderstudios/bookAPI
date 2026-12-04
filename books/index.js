import { addBook, editBook, deleteBook } from "./mutations/books.mutations.js";
import { getBook, listBooks } from "./queries/books.queries.js";

export const typeDefs = `#grpahql
#OBJECTS TYPES
#This 'Book' type defines the queryable ields or every book in or data source.
type Book {
    id: ID!
    title: String!
    author: String!
    isbn: String
    genre: String
    published: String
}
#INPUT TYPES
input BookToEdit {
    id: ID!
    title: String!
    author: String!
    isbn: String
    genre: String
    published: String
}

input BooktoAdd {
    title: String!
    author: String!
    isbn: String
    genre: String
    published: String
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
    addBook: (_, { BooktoAdd }) => addItem(bookToAdd),
    editBook: (_, { BookToEdit }) => editItem(bookToEdit),
    deleteBook: (_, { id }) => deleteItem(id),
  },
};
