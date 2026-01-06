import { Link, useNavigate, useLocation } from "react-router-dom";

export default function UserNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  const isActive = (path) =>
    location.pathname === path
      ? { background: "rgba(255,255,255,0.15)", borderRadius: "8px" }
      : {};

  return (
    <nav style={styles.navbar}>
      {/* LEFT BRAND */}
      <h2 style={styles.title} onClick={() => navigate("/home")}>
        🚗 User Panel
      </h2>

      {/* RIGHT LINKS */}
      <div style={styles.links}>
        <Link to="/home" style={{ ...styles.link, ...isActive("/home") }}>
          Home
        </Link>
        <Link to="/profile" style={{ ...styles.link, ...isActive("/profile") }}>
          Profile
        </Link>
        <Link to="/history" style={{ ...styles.link, ...isActive("/history") }}>
          History
        </Link>
        <Link to="/parking" style={{ ...styles.link, ...isActive("/parking") }}>
          Parking Slots
        </Link>

        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </nav>
  );
}

/* ================== MODERN & CLEAN STYLES ================== */

const styles = {
  navbar: {
    padding: "14px 24px",
    background: "linear-gradient(90deg, #111827, #1f2937)",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 14px rgba(0,0,0,0.35)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },

  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "800",
    cursor: "pointer",
    letterSpacing: "0.5px",
  },

  links: {
    display: "flex",
    gap: "14px",
    alignItems: "center",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: "600",
    padding: "6px 12px",
    transition: "all 0.25s ease",
  },

  logoutBtn: {
    background: "#dc2626",
    color: "white",
    padding: "7px 14px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "700",
    marginLeft: "10px",
    transition: "background 0.25s ease",
  },
};
