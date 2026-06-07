import order from "../assets/order-empty.svg"
import styles from "./OrderTrackingPage.module.css"
function OrderTrackingPage() {
  return (
    <div className={styles.container}>
      
      <h2>هنوز هیچ سفارشی ثبت نکردید!</h2>
      <img src={order} alt="" />

    </div>
  )
}

export default OrderTrackingPage