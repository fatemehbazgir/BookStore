import React, { useState } from "react";
import styles from "./ReviewForm.module.css";
const ReviewForm = ({ addReview }) => {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (name && rating && comment) {
      addReview({ name, rating, comment });
      setName("");
      setRating(0);
      setComment("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.container}>
      <label htmlFor="name">نام کاربری:</label>
      <input
        type="text"
        id="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <br />
      <label htmlFor="rating">امتیاز:</label>
      <select
        id="rating"
        value={rating}
        onChange={(event) => setRating(event.target.value)}
      >
        <option value="">-- انتخاب امتیاز --</option>
        <option value="⭐">⭐</option>
        <option value="⭐⭐">⭐⭐</option>
        <option value="⭐⭐⭐">⭐⭐⭐</option>
        <option value="⭐⭐⭐⭐">⭐⭐⭐⭐</option>
        <option value="⭐⭐⭐⭐⭐">⭐⭐⭐⭐⭐⭐</option>
      </select>
      <br />
      <div className={styles.comments}>
      <label htmlFor="comment">نظر خود را وارد کنید:</label>
        <textarea 
         cols="30" 
         rows="10"
          id="comment"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
      </div>
      <br />
      <button type="submit" className={styles.submit}>ثبت نظر</button>
    </form>
  );
};

const ProductReviews = () => {
  const [reviews, setReviews] = useState([]);

  const addReview = (review) => {
    setReviews([...reviews, review]);
  };

  return (
    <div>
      <h2 className={styles.title}>نظرات کاربران</h2>
      <ReviewForm addReview={addReview} />
      <ul>
        {reviews.map((review, index) => (
          <li key={index}>
            <h2>{review.name}</h2>
            <p>امتیاز: {review.rating}</p>
            <p>{review.comment}</p>
            <hr/>
          </li>
        ))}
      </ul>
    </div>
  );
};

export { ProductReviews };
