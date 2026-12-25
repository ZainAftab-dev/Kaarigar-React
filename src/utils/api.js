// Functions that talk to the backend (server.js)

// Send a request and return the answer. If something went wrong, throw an error with the message.
async function request(url, options) {
  const response = await fetch(url, options);
  const data = await response.json().catch(() => ({ message: "The server is not responding." }));

  if (!response.ok) {
    throw new Error(data.message);
  }
  return data;
}

// Send data to the backend as JSON
function post(url, data) {
  return request(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
}

export function signupUser(user) {
  return post("/api/signup", user);
}

export function loginUser(email, password) {
  return post("/api/login", { email: email, password: password });
}

export function saveOrder(order) {
  return post("/api/orders", order);
}

export function getOrders(userId) {
  return request("/api/orders/" + userId);
}
