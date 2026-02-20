import { Routes, Route } from "react-router-dom";
import Home from "../assets/Home";
import products from "../assets/Products";
import productDetails from "../asset/ProductDetails";
import cart from "../assets/Cart";
import wishlist from "../assets/Wishlist";
import checkout from "../assets/Checkout";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<products />} />
      <Route path="/products/:id" element={<productDetails />} />
      <Route path="/cart" element={<cart />} />
      <Route path="/wishlist" element={<wishlist />} />
      <Route path="/checkout" element={<checkout />} />
    </Routes>
  );
};

export default AppRoutes;