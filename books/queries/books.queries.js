import { getItem, listItems } from "../models/books.models.js";

export const getBook = (id) => {
  try {
    const res = getItem(id);
    return res;
  } catch (error) {
    return error;
  }
};

export const listBooks = () => {
  try {
    const res = listBooks();
    return res;
  } catch (error) {
    return error;
  }
};
