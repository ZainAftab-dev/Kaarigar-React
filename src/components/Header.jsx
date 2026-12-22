// Top bar, logo, search box and menu (shown on every page)

import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Header({ cart, user, logout }) {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Close the mobile menu when the user goes to another page
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Count how many items are in the cart
  let count = 0;
  for (const item of cart) {
    count = count + item.quantity;
  }

  function handleSearch(event) {
    event.preventDefault(); // stop the form from reloading the page
    navigate("/shop?search=" + encodeURIComponent(search));
    setSearch("");
  }

  return (
    <>
      <div className="top-bar">Free delivery on orders of Rs. 3,000 or more | Cash on Delivery all over Pakistan</div>

      <header className="header">
        <div className="container nav">
          <Link to="/" className="logo">Kaarigar</Link>

          <form className="search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search handmade products..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          <button className="menu-btn" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>&#9776;</button>

          <nav className={menuOpen ? "menu open" : "menu"}>
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/orders">My Orders</Link>
            {user ? (
              <button className="logout" onClick={logout}>Logout ({user.name})</button>
            ) : (
              <Link to="/login">Login</Link>
            )}
            <Link to="/cart">Cart <span id="cart-count">{count}</span></Link>
          </nav>
        </div>
      </header>
    </>
  );
}

export default Header;
