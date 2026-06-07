import { Link, useParams } from "react-router-dom";
import { useBookDetails } from "../context/BookContext";
import Loader from "../components/Loader";

import styles from "./BookDetailsPage.module.css";

import { SiOpenproject } from "react-icons/si";
import { IoMdPricetag } from "react-icons/io";
import { FaArrowLeft } from "react-icons/fa";
import { ProductReviews } from "../components/ReviewForm";

function BookDetailsPage() {
  const { id } = useParams();
  const bookDetails = useBookDetails(id);
  if (!bookDetails) return <Loader />;
  return (
    <>
      <div className={styles.container}>
        <img src={bookDetails.image} alt={bookDetails.title} />
        <div className={styles.information}>
          <h3 className={styles.title}>{bookDetails.title}</h3>
          <p className={styles.category}>
            <SiOpenproject />
            {bookDetails.category}
          </p>
          <span>
            <p>خلاصه داستان</p>
          </span>
          <p className={styles.description}>{bookDetails.part}</p>
          <hr />
          <span>
            <p>نقد و بررسی</p>
          </span>
          <p className={styles.description}>{bookDetails.review}</p>
          <hr />
          <span>
            <p>نویسنده</p>
          </span>
          <p className={styles.description}>{bookDetails.introducing}</p>
          <hr />

          <span>سال انتشار:</span>
          <p>{bookDetails.year}</p>

          <span>تعداد صفحات کتاب:</span>
          <p>{bookDetails.pages}صفحه</p>

          <div>
            <span className={styles.price}>
              <IoMdPricetag />
              {bookDetails.price}
            </span>
            <Link to="/books">
              <FaArrowLeft />
              <span>بازگشت به صفحه اصلی</span>
            </Link>
          </div>
        </div>
      </div>
      <ProductReviews />
    </>
  );
}

export default BookDetailsPage;
