import React, { useState } from "react";
import "./Auth.css";

function Signup({ goLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setMsg("Please fill all fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.username === username)) {
      setMsg("User already exists");
      return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));

    setMsg("Signup successful! Now login.");
    setUsername("");
    setPassword("");
  };

  return (
    <div className="box">
      <h2>Create Account</h2>

      <form onSubmit={handleSignup}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button>Create Account</button>
      </form>

      <p className="msg">{msg}</p>

      <p className="switch">
        Already have an account?{" "}
        <span onClick={goLogin}>Login</span>
      </p>
    </div>
  );
}

export default Signup;
