import { TbChecklist } from "react-icons/tb";
import { FaHashtag } from "react-icons/fa";
import { BsPatchCheck } from "react-icons/bs";
import { sp } from "../helper/replaceNumber";
import styles from "./BasketSidebar.module.css";
function BasketSidebar({ state, clickHandler }) {
  const { total } = state;
  return (
    <div className={styles.sidebar}>
      <div>
        <TbChecklist />
        <p>جمع سبد خرید:</p>
        <span>{<p>{`${sp(total)} تومان`}</p>}</span>
      </div>
      <div>
        <FaHashtag />
        <p>تعداد خرید:</p>
        <span>{state.itemsCounter}</span>
      </div>
      <div>
        <BsPatchCheck />
        <p>وضعیت پرداخت:</p>
        <span>{!state.checkout && "درحال انجام سفارش"}</span>
      </div>
      <button onClick={() => clickHandler("CHECKOUT")}>
        تایید و تکمیل سفارش
      </button>
    </div>
  );
}

export default BasketSidebar;
