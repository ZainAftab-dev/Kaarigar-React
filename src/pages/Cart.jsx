// Cart page: show items, change quantity, remove items, show total

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { findProduct, formatPrice, getCartTotal, getDeliveryCharge } from "../utils/helpers.js";

function Cart({ cart, changeQuantity, removeItem }) {
  useEffect(() => {
    document.title = "Cart | Kaarigar";
  }, []);

  if (cart.length === 0) {
    return (
      <section className="container section">
        <h1>Your Cart</h1>
        <p className="empty">Your cart is empty.</p>
        <Link to="/shop" className="btn">Start Shopping</Link>
      </section>
    );
  }

  const subtotal = getCartTotal(cart);
  const delivery = getDeliveryCharge(subtotal);

  return (
    <section className="container section">
      <h1>Your Cart</h1>

      {cart.map((item) => {
        const product = findProduct(item.id);
        return (
          <div className="cart-item" key={item.id}>
            <img src={product.image} alt={product.name} />
            <div className="cart-details">
              <Link to={"/product/" + product.id}>{product.name}</Link>
              <p>{formatPrice(product.price)} each</p>
              <div className="qty-buttons">
                <button onClick={() => changeQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                <button className="remove" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
            <p className="item-total">{formatPrice(product.price * item.quantity)}</p>
          </div>
        );
      })}

      <div className="summary">
        <p>Subtotal: <b>{formatPrice(subtotal)}</b></p>
        <p>Delivery: <b>{delivery === 0 ? "Free" : formatPrice(delivery)}</b></p>
        <p className="total">Total: {formatPrice(subtotal + delivery)}</p>
        <Link to="/checkout" className="btn">Proceed to Checkout</Link>
      </div>
    </section>
  );
}

export default Cart;
