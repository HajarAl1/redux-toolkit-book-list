import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import Stats from "./components/Stats";

function App() {
  return (
    <>
      <h1>Ma liste de lecture</h1>
      <Stats />
      <BookForm />
      <BookList />
    </>
  );
}

export default App;
