
import React, { useState } from "react";

function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    const users = JSON.parse(
      localStorage.getItem("registeredUsers") || "[]"
    );

    const cleanEmail = email.trim().toLowerCase();

    if (isRegister) {
      if (!name.trim() || !cleanEmail || !password || !confirmPassword) {
        setMessage("Please fill all fields.");
        return;
      }

      if (password !== confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }

      const existingUser = users.find(
        (user) => user.email === cleanEmail
      );

      if (existingUser) {
        setMessage("Email already registered. Please login.");
        return;
      }

      users.push({
        name: name.trim(),
        email: cleanEmail,
        password: password
      });

      localStorage.setItem(
        "registeredUsers",
        JSON.stringify(users)
      );

      setIsRegister(false);
      setName("");
      setPassword("");
      setConfirmPassword("");
      setMessage("Registration successful! Please login.");
    } else {
      const existingUser = users.find(
        (user) =>
          user.email === cleanEmail &&
          user.password === password
      );

      if (!existingUser) {
        const emailExists = users.some(
          (user) => user.email === cleanEmail
        );

        if (!emailExists) {
          setMessage("You are not registered. Please register first.");
        } else {
          setMessage("Incorrect password. Try again.");
        }
        return;
      }

      onLogin();
    }
  };

  return (
   <div className="auth-page">

  <div className="auth-left">
    <div className="auth-left-content">
      <h1>AI Event Planner</h1>
      <h2>Plan Your Perfect Event</h2>
      <p>
        Smart event management made simple.
        Discover venues, manage budgets and
        create unforgettable celebrations.
      </p>
    </div>
  </div>

  <div className="auth-right">
   <div className="auth-container">
      <h1>AI Event Planner</h1>
      <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

      
      <form onSubmit={handleSubmit}>
        {isRegister && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {isRegister && (
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        )}

        {message && <p>{message}</p>}

        <button type="submit">
  {isRegister ? "Create Account" : "Login"}
</button>
      </form>
      <p className="auth-switch-text">
  {isRegister ? "Already registered?" : "New here?"}

  <button
    type="button"
    className="auth-switch-link"
    onClick={() => {
      setIsRegister(!isRegister);
      setMessage("");
    }}
  >
    {isRegister ? "Login" : "Create Account"}
  </button>
</p>
        </div>
  </div>
</div>
  );
}

export default Auth;
