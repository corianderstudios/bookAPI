import db from "../../db/db.js";

export const getItem = (id) => {
  try {
    const book = db?.books?.filter((book) => book?.id === parseInt(id))[0];
    return book;
  } catch (error) {
    console.log("Error", error);
    return error;
  }
};

export const listItems = () => {
  try {
    return db?.books;
  } catch (error) {
    console.log("Error", error);
    return error;
  }
};

export const editItem = (id, data) => {
  try {
    const index = db.books.findIndex((book) => book.id === parseInt(id));

    if (index === -1) throw new Error("Book not found");
    else {
      data.id = parseInt(data.id);
      db.books[index] = data;
      return db.books[index];
    }
  } catch (error) {
    console.log("Error", error);
    return error;
  }
};

export const addItem = (data) => {
  try {
    const newBook = { id: db.books.length + 1, ...data };
    db.books.push(newBook);
    return newBook;
  } catch (error) {
    console.log("Error", error);
    return error;
  }
};

export const deleteItem = (id) => {
  try {
    const index = db.books.findIndex((book) => book.id === parseInt(id));
    if (index === -1) throw new Error("Book not found");
    else {
      db.books.splice(index, 1);
      return db.books;
    }
  } catch (error) {
    console.log("Error", error);
    return error;
  }
};
