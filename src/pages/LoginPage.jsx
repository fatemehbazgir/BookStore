import React, { useEffect, useState } from "react";
import styles from "./LoginPage.module.css";
import { Link } from "react-router-dom";
import { users } from "../constants/jsonUser";
import Cookies from "js-cookie";

function LoginPage() {
  const [allUsers, setAllUsers] = useState(users);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [data, setData] = useState();
  useEffect(() => {
    const storedData = localStorage.getItem("myData");
    if (storedData) {
      setData(JSON.parse(storedData));
    }
  }, []);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert("لطفا نام کاربری و رمز عبور خود را وارد کنید.");
      return;
    }
    data.map((user) => {
      if (username === user.username && password === user.password) {
        location.assign("/books");
        const expires = new Date();
        expires.setMinutes(expires.getMinutes() + 30);
        Cookies.set("username", "username", { expires });
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div>
        <Link to="/books" className={styles.backHome}>
          بازگشت به صفحه اصلی
        </Link>
      </div>
      <p className={styles.first}>ورود</p>
      <div className={styles.container}>
        <div className={styles.username}>
          <label htmlFor="username">نام کاربری</label>
          <input
            placeholder="نام کاربری را وارد کنید..."
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <br />

        <div className={styles.password}>
          <label htmlFor="password">رمز عبور</label>
          <input
            placeholder="رمز عبور را وارد کنید..."
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>
      <br />

      <button type="submit" className={styles.submit}>
        ورود به حساب
      </button>
      <br />
      <div className={styles.register}>
        <p>
          اگر هنوز ثبت نام نکردید، <Link to="/register">ثبت نام کنید</Link>
        </p>
      </div>
      <br />
      <div className={styles.forget}>
        <p>
          اگر رمز عبور خود را فراموش کردید،{" "}
          <Link to="/password-recovery">برای بازیابی رمز عبور کلیک کنید</Link>
        </p>
      </div>
    </form>
  );
}

export default LoginPage;
