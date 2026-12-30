import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook } from "../store/booksSlice";

function BookForm() {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();
    if (title.trim() !== "") {
      dispatch(addBook({ id: Date.now(), title: title.trim(), read: false }));
      setTitle("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Titre du livre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button>Ajouter</button>
    </form>
  );
}

export default BookForm;
