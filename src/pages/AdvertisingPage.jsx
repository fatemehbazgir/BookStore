import React, { useState } from "react";
import { Link } from "react-router-dom";

import styles from "./AdvertisingPage.module.css";

function AdvertisingPage() {
  const [bookName, setBookName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [url, setUrl] = useState("");
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bookName || !price || !email || !url) {
      alert("لطفا تمام مقادیر را وارد کنید");
      return;
    }

    location.assign("/books");
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div>
        <Link to="/books" className={styles.backHome}>
          بازگشت به صفحه اصلی
        </Link>
      </div>
      <p className={styles.first}>آگهی فروش کتاب</p>

      <div className={styles.container}>
        <div>
          <div className={styles.bookName}>
            <label htmlFor="bookName">نام کتاب</label>
            <input
              placeholder="نام کتاب را وارد کنید..."
              type="text"
              id="bookName"
              value={bookName}
              onChange={(e) => setBookName(e.target.value)}
            />
          </div>
          <br />

          <div className={styles.category}>
            <label htmlFor="category">دسته بندی</label>
            <input
              placeholder="دسته بندی را مشخص کنید..."
              type="text"
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>
          <br />

          <div className={styles.price}>
            <label htmlFor="price">قیمت</label>
            <input
              placeholder="قیمت را وارد کنید...(به ریال بنویسید)"
              type="text"
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <br />
          <div className={styles.description}>
            <label htmlFor="description">توضیحات</label>
            <input
              placeholder="توضیحات را بنویسید..."
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <br />

          <div className={styles.address}>
            <label htmlFor="address">آدرس فروشگاه</label>
            <input
              placeholder="آدرس فروشگاه خود را وارد کنید..."
              type="text"
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          <br />

          <div className={styles.email}>
            <label htmlFor="email">ایمیل فروشگاه</label>
            <input
              placeholder="ایمیل فروشگاه خود را وارد کنید..."
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        <div className={styles.url}>
          <input
            type="url"
            placeholder="افزودن تصویر +"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
      </div>

      <br />

      <button type="submit" className={styles.submit}>
        ثبت آگهی فروش
      </button>
    </form>
  );
}

export default AdvertisingPage;
