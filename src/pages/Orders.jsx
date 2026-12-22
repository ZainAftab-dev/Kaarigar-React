// My Orders page: show the orders of the logged-in user

import { useEffect } from "react";
import { Link } from "react-router-dom";
import { getOrders } from "../utils/storage.js";
import { formatPrice } from "../utils/helpers.js";

function Orders({ user }) {
  useEffect(() => {
    document.title = "My Orders | Kaarigar";
  }, []);

  if (!user) {
    return (
      <section className="container section">
        <h1>My Orders</h1>
        <p className="empty">Please login to see your orders.</p>
        <Link to="/login" className="btn">Login</Link>
      </section>
    );
  }

  // Keep only this user's orders, newest first
  const orders = getOrders().filter((order) => order.email === user.email).reverse();

  return (
    <section className="container section">
      <h1>My Orders</h1>

      {orders.length === 0 && (
        <>
          <p className="empty">You have no orders yet.</p>
          <Link to="/shop" className="btn">Start Shopping</Link>
        </>
      )}

      {orders.map((order) => (
        <div className="order" key={order.id}>
          <div className="order-head">
            <p>Order <b>#{order.id}</b></p>
            <p>{order.date}</p>
            <span className="status">{order.status}</span>
          </div>
          <ul>
            {order.items.map((item) => (
              <li key={item.name}>{item.name} x {item.quantity} - {formatPrice(item.price * item.quantity)}</li>
            ))}
          </ul>
          <p>Deliver to: {order.name}, {order.address}, {order.city}</p>
          <p>Payment: {order.payment}</p>
          <p className="total">Total: {formatPrice(order.total)}</p>
        </div>
      ))}
    </section>
  );
}

export default Orders;
