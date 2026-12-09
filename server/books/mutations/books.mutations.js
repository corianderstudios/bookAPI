import { editItem, addItem, deleteItem } from "../models/books.models.js";

export const addBook = (bookToAdd) => {
  try {
    const res = addItem(bookToAdd);
    return res;
  } catch (error) {
    return error;
  }
};

export const editBook = (bookToEdit) => {
  try {
    const res = editItem(bookToEdit);
    return res;
  } catch (error) {
    return error;
  }
};

export const deleteBook = (id) => {
  try {
    const res = deleteItem(id);
    return res;
  } catch (error) {
    return error;
  }
};
