import { createQueryObject } from "../helper/helper";
import { FaListUl } from "react-icons/fa";
import { categories } from "../constants/list";
import styles from "../components/Sidebar.module.css";


function SideBar({ query, setQuery }) {
  const categoryHandler = (event) => {
    const { tagName } = event.target;
    const category = event.target.innerText;

    if (tagName !== "LI") return;

    setQuery((query) => createQueryObject(query, { category }));
  };
  return (
    <div className={styles.sidebar}>
      <div>
        <FaListUl />
        <p>دسته بندی کتاب ها</p>
      </div>
      <ul onClick={categoryHandler}>
        {categories.map((item) => (
          <li
            key={item.id}
            className={item.type === query.category ? styles.selected : null}
          >
            {item.type}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SideBar;
