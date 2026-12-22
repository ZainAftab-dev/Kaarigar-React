// Functions that read saved data from localStorage

// Get the cart. If nothing is saved, return an empty list.
export function getCart() {
  const cart = localStorage.getItem("cart");
  if (cart === null) {
    return [];
  }
  return JSON.parse(cart);
}

// Get all users. The first time, add one demo user so we can log in.
export function getUsers() {
  const users = localStorage.getItem("users");
  if (users === null) {
    return [{ name: "Ahmed Khan", email: "ahmed@gmail.com", password: "123456" }];
  }
  return JSON.parse(users);
}

// The user who is logged in (or null if nobody is logged in)
export function getCurrentUser() {
  const user = localStorage.getItem("currentUser");
  if (user === null) {
    return null;
  }
  return JSON.parse(user);
}

export function getOrders() {
  const orders = localStorage.getItem("orders");
  if (orders === null) {
    return [];
  }
  return JSON.parse(orders);
}
