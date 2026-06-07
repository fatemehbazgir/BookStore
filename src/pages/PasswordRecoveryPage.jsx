import React, { useState } from "react";
import styles from "./PasswordRecoveryPage.module.css";
import { Link } from "react-router-dom";

function PasswordRecoveryPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      alert("لطفا ایمیل خود را وارد کنید!");
      return;
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div>
        <Link to="/books" className={styles.backHome}>
          بازگشت به صفحه اصلی
        </Link>
      </div>
      <p className={styles.first}>بازیابی رمز عبور</p>
      <div className={styles.container}>
        <div className={styles.email}>
          <label htmlFor="username">ایمیل</label>
          <input
            placeholder="ایمیل خود را وارد کنید..."
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>
      <button type="submit" className={styles.submit}>
        ارسال رمز عبور جدید به ایمیل
      </button>
    </form>
  );
}

export default PasswordRecoveryPage;
