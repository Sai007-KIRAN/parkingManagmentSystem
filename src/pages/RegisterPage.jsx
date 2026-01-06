import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    if (!username || !password) {
      Swal.fire("Missing Fields!", "Please enter both username and password.", "warning");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.username === username)) {
      Swal.fire("Username Exists!", "Choose a different username.", "error");
      return;
    }

    users.push({
      username,
      password,
      parkingSlots: [],
      createdAt: new Date(),
    });

    localStorage.setItem("users", JSON.stringify(users));

    Swal.fire({
      title: "Registration Successful 🎉",
      text: "Your account has been created.",
      icon: "success",
    }).then(() => navigate("/"));
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* Header */}
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Join and manage your parking easily</p>

        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          value={username}
          style={styles.input}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          style={styles.input}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Register Button */}
        <button
          style={styles.button}
          onClick={handleRegister}
        >
          Register
        </button>

        {/* Footer */}
        <p style={styles.footerText}>
          Already have an account?
          <span style={styles.link} onClick={() => navigate("/")}>
            {" "}Login
          </span>
        </p>
      </div>
    </div>
  );
}

/* ================= MODERN UI STYLES ================= */

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Segoe UI, sans-serif",
  },

  card: {
    width: "360px",
    padding: "36px",
    background: "rgba(255,255,255,0.95)",
    borderRadius: "18px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
    textAlign: "center",
    animation: "fadeIn 0.4s ease",
  },

  title: {
    fontSize: "26px",
    fontWeight: "800",
    color: "#1f2937",
    marginBottom: "6px",
  },

  subtitle: {
    fontSize: "14px",
    color: "#6b7280",
    marginBottom: "24px",
  },

  input: {
    width: "100%",
    padding: "14px",
    fontSize: "15px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    marginBottom: "14px",
    outline: "none",
    transition: "0.25s",
  },

  button: {
    width: "100%",
    padding: "14px",
    fontSize: "16px",
    background: "#6366f1",
    border: "none",
    color: "white",
    borderRadius: "12px",
    cursor: "pointer",
    marginTop: "10px",
    fontWeight: "700",
    transition: "0.3s",
  },

  footerText: {
    marginTop: "18px",
    fontSize: "14px",
    color: "#6b7280",
  },

  link: {
    color: "#6366f1",
    fontWeight: "600",
    cursor: "pointer",
  },
};
