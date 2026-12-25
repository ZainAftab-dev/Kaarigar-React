// Signup page: create a new account

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../utils/api.js";

function Signup({ login }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Sign Up | Kaarigar";
  }, []);

  async function handleSignup(event) {
    event.preventDefault();

    // Check the form
    if (name.trim().length < 3) {
      setError("Name must be at least 3 letters.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    // The backend saves the new user in MongoDB
    let newUser;
    try {
      newUser = await signupUser({ name: name.trim(), email: email.trim(), password: password });
    } catch (err) {
      setError(err.message);
      return;
    }

    login(newUser);

    alert("Account created! Welcome, " + newUser.name + ".");
    navigate("/");
  }

  return (
    <section className="container section">
      <form className="form-box small" onSubmit={handleSignup}>
        <h1>Create Account</h1>

        <label htmlFor="name">Full Name</label>
        <input type="text" id="name" value={name} onChange={(event) => setName(event.target.value)} />

        <label htmlFor="email">Email</label>
        <input type="text" id="email" value={email} onChange={(event) => setEmail(event.target.value)} />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" value={password} onChange={(event) => setPassword(event.target.value)} />

        <label htmlFor="confirm">Confirm Password</label>
        <input type="password" id="confirm" value={confirm} onChange={(event) => setConfirm(event.target.value)} />

        <p className="error">{error}</p>
        <button type="submit" className="btn">Sign Up</button>

        <p>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </section>
  );
}

export default Signup;
