// Shown when the address does not match any page

import { useEffect } from "react";
import { Link } from "react-router-dom";

function NotFound() {
  useEffect(() => {
    document.title = "Page not found | Kaarigar";
  }, []);

  return (
    <section className="container section">
      <h1>Page not found</h1>
      <p className="empty">This page does not exist.</p>
      <Link to="/" className="btn">Go to Home</Link>
    </section>
  );
}

export default NotFound;
