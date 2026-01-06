import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Box
} from "@mui/material";

export default function AdminNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  const isActive = (path) =>
    location.pathname === path
      ? {
          background: "rgba(255,255,255,0.15)",
          borderRadius: "8px",
        }
      : {};

  return (
    <AppBar
      position="sticky"
      elevation={4}
      className="!bg-gray-900"
    >
      <Toolbar className="flex justify-between px-6 py-2">

        {/* LEFT BRAND */}
        <Box
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/admin/home")}
        >
          <Typography
            variant="h6"
            className="font-extrabold tracking-wide"
          >
            🚗 Admin Dashboard
          </Typography>
        </Box>

        {/* RIGHT ACTIONS */}
        <Box className="flex items-center gap-3">

          <Button
            color="inherit"
            onClick={() => navigate("/admin/home")}
            sx={{
              px: 2,
              fontWeight: 600,
              ...isActive("/admin/home"),
            }}
          >
            Home
          </Button>

          <Button
            color="inherit"
            onClick={() => navigate("/admin/profile")}
            sx={{
              px: 2,
              fontWeight: 600,
              ...isActive("/admin/profile"),
            }}
          >
            Profile
          </Button>

          {/* LOGOUT */}
          <Button
            variant="contained"
            onClick={handleLogout}
            sx={{
              ml: 2,
              backgroundColor: "#dc2626",
              fontWeight: 700,
              borderRadius: "10px",
              px: 3,
              "&:hover": {
                backgroundColor: "#b91c1c",
              },
            }}
          >
            Logout
          </Button>
        </Box>

      </Toolbar>
    </AppBar>
  );
}
