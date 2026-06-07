import { Link } from "react-router-dom";
import { PiShoppingCartSimpleBold } from "react-icons/pi";
import { GiBookCover } from "react-icons/gi";
import { useCart } from "../context/CartContext";
import styles from "./Header.module.css";
import Cookies from "js-cookie";

function Header() {
  const username = Cookies.get("username");

  const [state] = useCart();

  const logoutHandler = () => {
    Cookies.remove("username");
    location.assign("/books");
  };
  return (
    <header className={styles.header}>
      <Link to="/books">
        <GiBookCover />
      </Link>
      <Link to="/books" className={styles.homePage}>
        صفحه اصلی
      </Link>
      <Link to="/advertising" className={styles.homePage}>
        ثبت آگهی
      </Link>
      {username && (
        <Link to="/order" className={styles.homePage}>
          پیگیری سفارش
        </Link>
      )}
      {username && (
        <Link className={styles.homePage} onClick={logoutHandler}>
          خروج از حساب کاربری
        </Link>
      )}
      <Link to="/checkout">
        <div className={styles.shopping}>
          <PiShoppingCartSimpleBold />
          {!!state.itemsCounter && <span>{state.itemsCounter}</span>}
        </div>
      </Link>
      <div className={styles.userProfile}>
        <Link to="/login">ورود</Link> / <Link to="/register">ثبت نام</Link>
      </div>
    </header>
  );
}

export default Header;
