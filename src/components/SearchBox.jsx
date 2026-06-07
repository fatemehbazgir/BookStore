import { ImSearch } from "react-icons/im";
import { createQueryObject } from "../helper/helper";

import styles from "../components/SearchBox.module.css";

function SearchBox({ search, setSearch, setQuery }) {
  const searchHandler = () => {
    setQuery((query) => createQueryObject(query, { search }));
  };

  return (
    <div className={styles.search}>
      <button onClick={searchHandler}>
        <ImSearch />
      </button>
      <input
        type="text"
        placeholder="نام کتاب، نویسنده ویا موضوع مورد نظر خود را جستجو کنید..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBox;
