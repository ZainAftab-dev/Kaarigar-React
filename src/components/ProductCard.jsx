// One product card (used on the home page and shop page)

import { Link } from "react-router-dom";
import { formatPrice } from "../utils/helpers.js";

function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <Link to={"/product/" + product.id}>
        <img src={product.image} alt={product.name} />
      </Link>
      <div className="card-body">
        <p className="card-category">{product.category}</p>
        <Link to={"/product/" + product.id} className="card-title">{product.name}</Link>
        <p className="price">{formatPrice(product.price)}</p>
        <button className="btn" onClick={() => addToCart(product.id, 1)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
