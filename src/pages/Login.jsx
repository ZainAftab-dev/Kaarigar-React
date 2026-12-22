// Login page

import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { getUsers } from "../utils/storage.js";

function Login({ login }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Login | Kaarigar";
  }, []);

  function handleLogin(event) {
    event.preventDefault();

    // Look for a user with this email and password
    const user = getUsers().find((u) => u.email === email.trim() && u.password === password);

    if (!user) {
      setError("Wrong email or password.");
      return;
    }

    login(user);
    alert("Welcome, " + user.name + "!");

    // Go back to checkout if the user came from there
    if (params.get("next") === "checkout") {
      navigate("/checkout");
    } else {
      navigate("/");
    }
  }

  return (
    <section className="container section">
      <form className="form-box small" onSubmit={handleLogin}>
        <h1>Login</h1>

        <label htmlFor="email">Email</label>
        <input type="email" id="email" required value={email} onChange={(event) => setEmail(event.target.value)} />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" required value={password} onChange={(event) => setPassword(event.target.value)} />

        <p className="error">{error}</p>
        <button type="submit" className="btn">Login</button>

        <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
        <p className="muted">Demo account: ahmed@gmail.com / 123456</p>
      </form>
    </section>
  );
}

export default Login;
