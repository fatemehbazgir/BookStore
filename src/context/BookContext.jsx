import { createContext, useContext, useEffect, useState } from "react";
import { Books } from "../constants/jsonBooks";

const BookContext = createContext();

function BookProvider({ children }) {
  const [books, setBooks] = useState([]);
  
  useEffect(() => {
    setBooks(Books);
  }, []);
  return <BookContext.Provider value={books}>{children}</BookContext.Provider>;
}

const useBook = () => {
  const books = useContext(BookContext);
  return books;
};

const useBookDetails = (id) => {
  const books = useContext(BookContext);
  const result = books.find((book) => book.id === id);
  return result;
};

export default BookProvider;
export { useBook, useBookDetails };
