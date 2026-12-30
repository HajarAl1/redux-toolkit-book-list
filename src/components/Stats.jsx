import { useSelector } from "react-redux";

function Stats() {
  const books = useSelector((state) => state.books.list);
  const lus = books.filter((book) => book.read).length;

  return (
    <p>
      Total : {books.length} | Lus : {lus} | Non lus : {books.length - lus}
    </p>
  );
}

export default Stats;
