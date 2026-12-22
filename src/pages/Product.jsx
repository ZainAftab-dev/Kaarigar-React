// Product page: show one product using the id in the address
// Example: /product/3 shows the product with id 3

import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { findProduct, formatPrice } from "../utils/helpers.js";

function Product({ addToCart }) {
  const { id } = useParams();
  const product = findProduct(id);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      document.title = product.name + " | Kaarigar";
    } else {
      document.title = "Product not found | Kaarigar";
    }
  }, [product]);

  function handleAdd() {
    const number = Number(quantity);
    if (!Number.isInteger(number) || number < 1 || number > 10) {
      alert("Please choose a quantity from 1 to 10.");
      return;
    }
    addToCart(product.id, number);
  }

  if (!product) {
    return (
      <section className="container section">
        <h2>Product not found</h2>
        <Link to="/shop" className="btn">Back to Shop</Link>
      </section>
    );
  }

  return (
    <section className="container section">
      <Link to="/shop" className="back">&larr; Back to Shop</Link>

      <div className="product">
        <img src={product.image} alt={product.name} className="product-image" />
        <div className="product-info">
          <p className="card-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>

          <label htmlFor="qty">Quantity</label>
          <input
            type="number"
            id="qty"
            min="1"
            max="10"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
          />

          <button className="btn" onClick={handleAdd}>Add to Cart</button>

          <ul className="info-list">
            <li>Free delivery on orders of Rs. 3,000 or more</li>
            <li>Cash on Delivery available</li>
            <li>Handmade in Pakistan</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Product;
