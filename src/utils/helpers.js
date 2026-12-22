// Small functions used on many pages

import { products } from "../data/products.js";

// Find one product by its id
export function findProduct(id) {
  return products.find((product) => product.id === Number(id));
}

// Show a price like "Rs. 2,500"
export function formatPrice(price) {
  return "Rs. " + price.toLocaleString("en-US");
}

// Total price of everything in the cart
export function getCartTotal(cart) {
  let total = 0;
  for (const item of cart) {
    total = total + findProduct(item.id).price * item.quantity;
  }
  return total;
}

// Delivery is free on Rs. 3000 or more, otherwise Rs. 200
export function getDeliveryCharge(subtotal) {
  if (subtotal >= 3000) {
    return 0;
  }
  return 200;
}
