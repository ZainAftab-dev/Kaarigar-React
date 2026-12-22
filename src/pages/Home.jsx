// Home page: banner, categories and the first 8 products

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

const categories = [
  { name: "Jewellery", image: "/images/kundan-set.jpg" },
  { name: "Clothing", image: "/images/phulkari-shawl.jpg" },
  { name: "Footwear", image: "/images/khussa.jpg" },
  { name: "Pottery", image: "/images/blue-pottery.jpg" },
  { name: "Home Decor", image: "/images/glass-lamp.jpg" },
  { name: "Beauty", image: "/images/soap.jpg" }
];

function Home({ addToCart }) {
  useEffect(() => {
    document.title = "Kaarigar | Handmade in Pakistan";
  }, []);

  return (
    <>
      {/* Hero section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h1>Discover handmade products from all over Pakistan</h1>
            <p>Khussas from Multan, Ajrak from Sindh, Kundan jewellery from Lahore. Bought directly from the people who make them.</p>
            <Link to="/shop" className="btn">Shop Now</Link>
          </div>
          <img src="/images/hero.jpg" alt="Women artisans doing embroidery" className="hero-image" />
        </div>
      </section>

      {/* Categories */}
      <section className="container section">
        <h2>Shop by Category</h2>
        <div className="categories">
          {categories.map((category) => (
            <Link to={"/shop?category=" + category.name} className="category" key={category.name}>
              <img src={category.image} alt={category.name} />
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="container section">
        <div className="section-head">
          <h2>Featured Products</h2>
          <Link to="/shop">View all</Link>
        </div>
        <div className="grid">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="container section">
        <div className="features">
          <div className="feature">
            <h3>Cash on Delivery</h3>
            <p>Pay when your order arrives at your door.</p>
          </div>
          <div className="feature">
            <h3>Free Delivery</h3>
            <p>On all orders of Rs. 3,000 or more.</p>
          </div>
          <div className="feature">
            <h3>100% Handmade</h3>
            <p>Every product is made by real artisans.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
