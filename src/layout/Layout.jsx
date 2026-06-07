import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";

import Header from "../components/Header";


import styles from "./Layout.module.css";
import { useLocation } from "react-router-dom";

function Layout({ children }) {
  const { pathname } = useLocation();

  return (
    <>
      {location.pathname.includes("/books") && <Header />}
      {location.pathname === "/checkout" && <Header />}
      {location.pathname === "/order" && <Header />}
      {location.pathname === "/show-advertising" && <Header />}

      {children}
      <footer className={styles.footer}>
        <p className={styles.paragraph}>
          وقتی وارد یک فروشگاه کتاب می‌شوی، حس خوبی به آدم دست می‌دهد. این ‌که
          کتاب را برمی‌داری و چند برگی از آن را ورق میزنی، شوق کتاب‌خوانی در
          وجودت اوج می گیرد. راستش، همین که بوی کتاب نو به مشام می‌رسد، آدم هوس
          کتاب می‌کند و دوست دارد بیشتر و بیشتر کتاب بخواند. در فروشگاه‌های
          مجازی، این حس و حال کمتر به چشم می‌خورد و آدم آن نزدیکی واقعی با کتاب
          را ندارد. اما فروشگاه ما هم حرف‌هایی برای گفتن دارد. اگرچه در فروشگاه
          اینترنتی شهر کتاب، خبری از بوی کتاب نیست، اما جایی است که برای تجربه‌ی
          یک خرید خوب می‌شود روی آن حساب کرد.🤍
        </p>
        <div>
          <p>تماس با ما</p>
          <ul>
            <li>
              <FaLocationDot />
              <p>تهران، خیابان سعادت، پلاک6</p>
            </li>
            <li>
              <FaPhone />
              <p>021-36569875</p>
            </li>
            <li>
              <MdEmail />
              <p>info@shahreketabiran.com</p>
            </li>
          </ul>
        </div>
      </footer>
    </>
  );
}

export default Layout;
