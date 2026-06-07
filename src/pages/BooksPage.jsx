import styles from "./BooksPage.module.css";

import Loader from "../components/Loader";
import Card from "../components/Card";

import { filterBooks, searchBooks } from "../helper/helper";
import { useSearchParams } from "react-router-dom";
import { useBook } from "../context/BookContext";
import { useEffect, useState } from "react";
import SearchBox from "../components/SearchBox";
import Sidebar from "../components/Sidebar";

function BooksPage() {
  const books = useBook();
  console.log(books);

  const [displayed, setDisplayed] = useState([]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState({});

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    setDisplayed(books);
  }, [books]);

  useEffect(() => {
    setSearchParams(query);
    let finalBooks = searchBooks(books, query.search);
    finalBooks = filterBooks(finalBooks, query.category);
    setDisplayed(finalBooks);
  }, [query]);



  return (
    <>
      <SearchBox search={search} setSearch={setSearch} setQuery={setQuery} />
      <div className={styles.container}>
        <div className={styles.books}>
          {!displayed.length && <Loader />}
          {displayed.map((book) => (
            <Card key={book.id} data={book} />
          ))}
        </div>
        <Sidebar query={query} setQuery={setQuery} />
      </div>
    </>
  );
}

export default BooksPage;
