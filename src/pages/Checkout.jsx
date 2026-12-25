// Checkout page: user must be logged in and cart must not be empty

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { findProduct, formatPrice, getCartTotal, getDeliveryCharge } from "../utils/helpers.js";
import { saveOrder } from "../utils/api.js";

function Checkout({ cart, user, clearCart }) {
  const [name, setName] = useState(user ? user.name : "");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Lahore");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Checkout | Kaarigar";
  }, []);

  if (!user) {
    return (
      <section className="container section">
        <h1>Checkout</h1>
        <p className="empty">Please login first to place an order.</p>
        <Link to="/login?next=checkout" className="btn">Login</Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="container section">
        <h1>Checkout</h1>
        <p className="empty">Your cart is empty.</p>
        <Link to="/shop" className="btn">Start Shopping</Link>
      </section>
    );
  }

  const subtotal = getCartTotal(cart);
  const delivery = getDeliveryCharge(subtotal);

  async function placeOrder(event) {
    event.preventDefault(); // stop the form from reloading the page

    // Check the form
    if (name.trim().length < 3) {
      setError("Please enter your full name.");
      return;
    }
    // phone must be 03 followed by 9 more digits
    if (!/^03[0-9]{9}$/.test(phone.trim())) {
      setError("Please enter a valid phone number like 03001234567.");
      return;
    }
    if (address.trim().length < 10) {
      setError("Please enter your complete address.");
      return;
    }

    // Copy the cart items into the order
    const items = cart.map((item) => {
      const product = findProduct(item.id);
      return { name: product.name, price: product.price, quantity: item.quantity };
    });

    const order = {
      userId: user.id,
      name: name.trim(),
      phone: phone.trim(),
      city: city,
      address: address.trim(),
      payment: payment,
      items: items,
      total: subtotal + delivery
    };

    // Save the order in MongoDB, then empty the cart
    setSaving(true); // stops a double click from placing two orders
    let savedOrder;
    try {
      savedOrder = await saveOrder(order);
    } catch (err) {
      setError(err.message);
      setSaving(false);
      return;
    }
    alert("Order placed successfully! Your order number is " + savedOrder._id);
    clearCart();
    navigate("/orders");
  }

  return (
    <section className="container section">
      <h1>Checkout</h1>

      <div className="checkout">
        <form className="form-box" onSubmit={placeOrder}>
          <h2>Delivery Details</h2>

          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" value={name} onChange={(event) => setName(event.target.value)} />

          <label htmlFor="phone">Phone Number</label>
          <input type="text" id="phone" placeholder="03001234567" value={phone} onChange={(event) => setPhone(event.target.value)} />

          <label htmlFor="city">City</label>
          <select id="city" value={city} onChange={(event) => setCity(event.target.value)}>
            <option>Lahore</option>
            <option>Karachi</option>
            <option>Islamabad</option>
            <option>Multan</option>
            <option>Faisalabad</option>
            <option>Peshawar</option>
            <option>Quetta</option>
          </select>

          <label htmlFor="address">Address</label>
          <textarea id="address" rows="3" placeholder="House no, street, area" value={address} onChange={(event) => setAddress(event.target.value)} />

          <h2>Payment Method</h2>
          {["Cash on Delivery", "JazzCash", "Easypaisa"].map((method) => (
            <label className="radio" key={method}>
              <input
                type="radio"
                name="payment"
                value={method}
                checked={payment === method}
                onChange={(event) => setPayment(event.target.value)}
              />
              {method}
            </label>
          ))}

          <p className="error">{error}</p>
          <button type="submit" className="btn" disabled={saving}>Place Order</button>
        </form>

        <div className="summary">
          <h2>Order Summary</h2>
          {cart.map((item) => {
            const product = findProduct(item.id);
            return (
              <p key={item.id}>
                {product.name} x {item.quantity} <b>{formatPrice(product.price * item.quantity)}</b>
              </p>
            );
          })}
          <hr />
          <p>Delivery: <b>{delivery === 0 ? "Free" : formatPrice(delivery)}</b></p>
          <p className="total">Total: {formatPrice(subtotal + delivery)}</p>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
