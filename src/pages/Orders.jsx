// My Orders page: show the orders of the logged-in user

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getOrders } from "../utils/api.js";
import { formatPrice } from "../utils/helpers.js";

function Orders({ user }) {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("Loading your orders...");

  useEffect(() => {
    document.title = "My Orders | Kaarigar";
  }, []);

  // Get this user's orders from MongoDB
  useEffect(() => {
    if (!user) {
      return;
    }
    getOrders(user.id)
      .then((list) => {
        setOrders(list);
        setMessage("You have no orders yet.");
      })
      .catch((err) => setMessage(err.message));
  }, [user]);

  if (!user) {
    return (
      <section className="container section">
        <h1>My Orders</h1>
        <p className="empty">Please login to see your orders.</p>
        <Link to="/login" className="btn">Login</Link>
      </section>
    );
  }

  return (
    <section className="container section">
      <h1>My Orders</h1>

      {orders.length === 0 && (
        <>
          <p className="empty">{message}</p>
          <Link to="/shop" className="btn">Start Shopping</Link>
        </>
      )}

      {orders.map((order) => (
        <div className="order" key={order._id}>
          <div className="order-head">
            <p>Order <b>#{order._id}</b></p>
            <p>{new Date(order.date).toLocaleDateString()}</p>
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
