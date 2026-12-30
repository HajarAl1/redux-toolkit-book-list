import { useDispatch, useSelector } from "react-redux";
import { deleteBook, toggleBook } from "../store/booksSlice";

function BookList() {
  const books = useSelector((state) => state.books.list);
  const dispatch = useDispatch();

  return (
    <ul>
      {books.map((book) => (
        <li key={book.id}>
          <span className={book.read ? "lu" : ""}>{book.title}</span>
          <button onClick={() => dispatch(toggleBook(book.id))}>
            {book.read ? "Non lu" : "Lu"}
          </button>
          <button className="supprimer" onClick={() => dispatch(deleteBook(book.id))}>
            Supprimer
          </button>
        </li>
      ))}
    </ul>
  );
}

export default BookList;
