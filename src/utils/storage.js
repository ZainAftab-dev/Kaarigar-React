// Functions that read saved data from localStorage

// Get the cart. If nothing is saved, return an empty list.
export function getCart() {
  const cart = localStorage.getItem("cart");
  if (cart === null) {
    return [];
  }
  return JSON.parse(cart);
}

// The user who is logged in (or null if nobody is logged in)
export function getCurrentUser() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  // Accounts from before MongoDB have no id, so they must log in again
  if (user === null || !user.id) {
    return null;
  }
  return user;
}
