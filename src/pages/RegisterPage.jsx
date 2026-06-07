import { useState } from "react";
import styles from "./RegisterPage.module.css";
import { Link } from "react-router-dom";
import { users } from "../constants/jsonUser";
import Cookies from "js-cookie";

function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [allUsers, setAllUsers] = useState(users);
  const existingData = localStorage.getItem("myData");
  let myData = allUsers;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || !rePassword) {
      alert("لطفا ایمیل و رمز عبور خود را وارد کنید.");
      return;
    }
    if (existingData) {
      myData = JSON.parse(existingData);
    } else {
      myData = allUsers;
    }

    {
      if (email && password && rePassword) {
        setAllUsers([...allUsers, { username: email, password}]);
        location.assign("/books");
        const expires = new Date();
        expires.setMinutes(expires.getMinutes() + 30);
        Cookies.set("username", "username", { expires });
        myData.push({ username: email, password });
        localStorage.setItem("myData", JSON.stringify(myData));
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div>
        <Link to="/books" className={styles.backHome}>
          بازگشت به صفحه اصلی
        </Link>
      </div>
      <p className={styles.first}>ثبت نام</p>
      <div className={styles.container}>
        <div className={styles.email}>
          <label htmlFor="email">ایمیل</label>
          <input
            placeholder="ایمیل خود را وارد کنید..."
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <br />

        <div className={styles.firstPassword}>
          <label htmlFor="password">رمز عبور</label>
          <input
            placeholder="رمز عبور خود را وارد کنید..."
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className={styles.secondPassword}>
          <label htmlFor="password">تکرار رمز عبور</label>
          <input
            placeholder="رمز عبور خود را وارد کنید..."
            type="password"
            id="password"
            value={rePassword}
            onChange={(e) => setRePassword(e.target.value)}
          />
        </div>
      </div>
      <br />

      <button type="submit" className={styles.userRegister}>
        ثبت نام
      </button>
      <br />
      <div className={styles.register}>
        <p>
          اگر حساب دارید، <Link to="/login">وارد شوید</Link>
        </p>
      </div>
      <br />
    </form>
  );
}

export default RegisterPage;
