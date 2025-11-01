import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Registered successfully!");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setMessage("❌ " + (data.error || "Registration failed"));
      }
    } catch (error) {
      console.error("Frontend error:", error);
      setMessage("❌ Cannot connect to backend");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>✨ Register</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />
          <button type="submit" className="btn">Register</button>
        </form>
        {message && <p>{message}</p>}
      </div>
    </div>
  );
}
