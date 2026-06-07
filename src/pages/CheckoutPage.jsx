import BasketCard from "../components/BasketCard";
import { useCart } from "../context/CartContext";
import emptyImg from "../assets/empty-cart.svg";
import styles from "./CheckoutPage.module.css";
import BasketSidebar from "../components/BasketSidebar";

function CheckoutPage() {
  const [state, dispatch] = useCart();

  const clickHandler = (type, payload) => dispatch({ type, payload });

  if (!state.itemsCounter) {
    return (
      <div className={styles.empty}>
        <img src={emptyImg} alt="" />
        <p>متاسفانه سبد خرید شما خالی است!</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <BasketSidebar state={state} clickHandler={clickHandler} />
      <div className={styles.books}>
        {state.selectedItems.map((book) => (
          <BasketCard key={book.id} data={book} clickHandler={clickHandler} />
        ))}
      </div>
    </div>
  );
}

export default CheckoutPage;
