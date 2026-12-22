// Footer (shown on every page)

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3 className="logo">Kaarigar</h3>
          <p>An online marketplace for handmade products made by artisans across Pakistan.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/shop?category=Jewellery">Jewellery</Link>
          <Link to="/shop?category=Clothing">Clothing</Link>
          <Link to="/shop?category=Footwear">Footwear</Link>
          <Link to="/shop?category=Pottery">Pottery</Link>
        </div>
        <div>
          <h4>Account</h4>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/cart">Cart</Link>
        </div>
      </div>
      <p className="copyright">&copy; 2026 Kaarigar. Handmade in Pakistan.</p>
    </footer>
  );
}

export default Footer;
