import React, { useState } from "react";
import "./Auth.css";

function Login({ goSignup }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(
      (u) => u.username === username && u.password === password
    );

    if (found) {
      setMsg("✅ Login successful!");
    } else {
      setMsg("❌ Invalid username or password");
    }
  };

  return (
    <div className="box">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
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

        <button>Login</button>
      </form>

      <p className="msg">{msg}</p>

      <p className="switch">
        Don’t have an account?{" "}
        <span onClick={goSignup}>Sign up</span>
      </p>
    </div>
  );
}

export default Login;
