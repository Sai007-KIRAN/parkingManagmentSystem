import React, { useEffect, useState } from "react";
import UserNavbar from "../component/UserNavBar.jsx";

export function HomePage() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      setBookings(currentUser.parkingSlots || []);
    }
  }, []);

  const cancelBooking = (index) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    let allUsers = JSON.parse(localStorage.getItem("users")) || [];

    currentUser.parkingSlots[index].status = "cancelled";

    allUsers = allUsers.map((u) =>
      u.username === currentUser.username ? currentUser : u
    );

    localStorage.setItem("users", JSON.stringify(allUsers));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    setBookings([...currentUser.parkingSlots]);
  };

  const total = bookings.length;
  const active = bookings.filter((b) => b.status === "active").length;
  const cancelled = bookings.filter((b) => b.status === "cancelled").length;

  return (
    <>
      <UserNavbar />

      <div style={styles.pageWrapper}>
        {/* LEFT PANEL */}
        <div style={styles.leftPanel}>
          <h2 style={styles.leftTitle}>Dashboard</h2>
          <p style={styles.leftSub}>Welcome back! Manage your bookings.</p>

          <div style={styles.cardBox}>
            <div style={styles.summaryCard}>
              <span>Total Bookings</span>
              <strong>{total}</strong>
            </div>

            <div style={{ ...styles.summaryCard, background: "#22c55e" }}>
              <span>Active</span>
              <strong>{active}</strong>
            </div>

            <div style={{ ...styles.summaryCard, background: "#ef4444" }}>
              <span>Cancelled</span>
              <strong>{cancelled}</strong>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div style={styles.rightPanel}>
          <h2 style={styles.tableTitle}>Your Parking Slots</h2>

          {bookings.length === 0 ? (
            <p style={styles.noData}>No bookings found.</p>
          ) : (
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>City</th>
                    <th style={styles.th}>Place</th>
                    <th style={styles.th}>Slot</th>
                    <th style={styles.th}>Start</th>
                    <th style={styles.th}>End</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((b, index) => (
                    <tr key={index} style={styles.tr}>
                      <td style={styles.td}>{b.city}</td>
                      <td style={styles.td}>{b.place}</td>
                      <td style={styles.td}>#{b.slot}</td>
                      <td style={styles.td}>{b.start}</td>
                      <td style={styles.td}>{b.end}</td>

                      <td style={styles.td}>
                        <span
                          style={{
                            ...styles.statusBadge,
                            background:
                              b.status === "active" ? "#22c55e" : "#ef4444",
                          }}
                        >
                          {b.status}
                        </span>
                      </td>

                      <td style={styles.td}>
                        {b.status === "active" ? (
                          <button
                            style={styles.cancelBtn}
                            onClick={() => cancelBooking(index)}
                          >
                            Cancel
                          </button>
                        ) : (
                          <span style={{ color: "#999" }}>—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/* ===================== CLEAN & MODERN CSS ===================== */

const styles = {
  pageWrapper: {
    display: "flex",
    gap: "24px",
    padding: "24px",
    background: "#f4f7fb",
    minHeight: "100vh",
  },

  leftPanel: {
    width: "260px",
    background: "#ffffff",
    padding: "24px",
    borderRadius: "18px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  },

  leftTitle: {
    fontSize: "24px",
    fontWeight: "700",
    marginBottom: "8px",
  },

  leftSub: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "20px",
  },

  cardBox: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  summaryCard: {
    padding: "16px",
    borderRadius: "14px",
    background: "#6366f1",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "15px",
    fontWeight: "600",
  },

  rightPanel: {
    flex: 1,
    background: "white",
    borderRadius: "18px",
    padding: "24px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  },

  tableTitle: {
    fontSize: "22px",
    fontWeight: "700",
    marginBottom: "16px",
  },

  noData: {
    textAlign: "center",
    fontSize: "16px",
    color: "#777",
  },

  tableWrapper: {
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    padding: "12px",
    fontSize: "14px",
    background: "#f1f3f5",
    borderBottom: "1px solid #ddd",
    textAlign: "center",
  },

  tr: {
    transition: "background 0.2s",
  },

  td: {
    padding: "12px",
    fontSize: "14px",
    borderBottom: "1px solid #eee",
    textAlign: "center",
  },

  statusBadge: {
    padding: "4px 10px",
    borderRadius: "12px",
    color: "white",
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "capitalize",
  },

  cancelBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "6px 12px",
    fontSize: "13px",
    cursor: "pointer",
  },
};
