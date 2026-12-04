import { editBook, addBook, deleteBook } from "../models/books.models.js";

export const addBook = (bookToAdd) => {
  try {
    const res = addBook(bookToAdd);
    return res;
  } catch (error) {
    return error;
  }
};

export const editBook = (bookToEdit) => {
  try {
    const res = editBook(bookToEdit);
    return res;
  } catch (error) {
    return error;
  }
};

export const deleteBook = (id) => {
  try {
    const res = deleteBook(id);
    return res;
  } catch (error) {
    return error;
  }
};
