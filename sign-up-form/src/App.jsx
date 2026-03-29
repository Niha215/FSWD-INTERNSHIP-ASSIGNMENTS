import React, { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const validate = () => {
    if (!email.includes("@")) {
      setMessage("❌ Invalid Email");
      return;
    }

    if (password.length < 6) {
      setMessage("❌ Weak Password (min 6 chars)");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setMessage("❌ Add at least one uppercase letter");
      return;
    }

    if (!/[0-9]/.test(password)) {
      setMessage("❌ Add at least one number");
      return;
    }

    setMessage("✅ Signup Successful!");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Signup Form</h1>

      <input
        type="text"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      /><br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      /><br /><br />

      <button onClick={validate}>Sign Up</button>

      <p>{message}</p>
    </div>
  );
}

export default App;