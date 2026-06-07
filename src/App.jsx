import { Navigate, Route, Routes } from "react-router-dom";

import Layout from "./layout/Layout";
import BooksPage from "./pages/BooksPage";
import BookDetailsPage from "./pages/BookDetailsPage";
import CheckoutPage from "./pages/CheckoutPage";
import PageNotFound from "./pages/404";
import OrderTrackingPage from "./pages/OrderTrackingPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import PasswordRecoveryPage from "./pages/PasswordRecoveryPage";
import BookProvider from "./context/BookContext";
import CartProvider from "./context/CartContext";
import AdvertisingPage from "./pages/AdvertisingPage";

function App() {
  return (
    <CartProvider>
      <BookProvider>
        <Layout>
          <Routes>
            <Route index element={<Navigate to="/books" replace />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/books/:id" element={<BookDetailsPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order" element={<OrderTrackingPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/advertising" element={<AdvertisingPage />} />
            <Route
              path="/password-recovery"
              element={<PasswordRecoveryPage />}
            />
            <Route path="/*" element={<PageNotFound />} />
          </Routes>
        </Layout>
      </BookProvider>
    </CartProvider>
  );
}

export default App;
