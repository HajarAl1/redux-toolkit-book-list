import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    { id: 1, title: "Le Petit Prince", read: false },
    { id: 2, title: "L'Alchimiste", read: true },
  ],
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.list.push(action.payload);
    },
    deleteBook: (state, action) => {
      state.list = state.list.filter((book) => book.id !== action.payload);
    },
    toggleBook: (state, action) => {
      state.list = state.list.map((book) =>
        book.id === action.payload ? { ...book, read: !book.read } : book
      );
    },
  },
});

export const { addBook, deleteBook, toggleBook } = booksSlice.actions;
export default booksSlice.reducer;
