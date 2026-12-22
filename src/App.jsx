// Main component: keeps the cart and the logged-in user, and decides which page to show

import { useState, useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { getCart, getCurrentUser } from "./utils/storage.js";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Orders from "./pages/Orders.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  const [cart, setCart] = useState(getCart());
  const [user, setUser] = useState(getCurrentUser());
  const location = useLocation();
  const navigate = useNavigate();

  // Every time the cart changes, save it in localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Every time the page changes, go to the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);


  // ---------- Cart ----------

  // Add a product. If it is already in the cart, increase the quantity.
  function addToCart(id, quantity) {
    const found = cart.find((item) => item.id === id);

    if (found) {
      changeQuantity(id, quantity);
    } else {
      setCart([...cart, { id: id, quantity: quantity }]);
    }
    alert("Product added to cart!");
  }

  // change = +1 or -1 (if the quantity becomes 0, the item is removed)
  function changeQuantity(id, change) {
    const newCart = cart.map((item) => {
      if (item.id === id) {
        return { id: item.id, quantity: item.quantity + change };
      }
      return item;
    });
    setCart(newCart.filter((item) => item.quantity > 0));
  }

  function removeItem(id) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }


  // ---------- User ----------

  function login(newUser) {
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    setUser(newUser);
  }

  function logout() {
    localStorage.removeItem("currentUser");
    setUser(null);
    alert("You have been logged out.");
    navigate("/");
  }


  return (
    <>
      <Header cart={cart} user={user} logout={logout} />

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} />} />
        <Route path="/product/:id" element={<Product addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} changeQuantity={changeQuantity} removeItem={removeItem} />} />
        <Route path="/checkout" element={<Checkout cart={cart} user={user} clearCart={clearCart} />} />
        <Route path="/login" element={<Login login={login} />} />
        <Route path="/signup" element={<Signup login={login} />} />
        <Route path="/orders" element={<Orders user={user} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
