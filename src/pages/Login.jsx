// Login page

import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { loginUser } from "../utils/api.js";

function Login({ login }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Login | Kaarigar";
  }, []);

  async function handleLogin(event) {
    event.preventDefault();

    // The backend checks the email and password in MongoDB
    let user;
    try {
      user = await loginUser(email.trim(), password);
    } catch (err) {
      setError(err.message);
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
      </form>
    </section>
  );
}

export default Login;
