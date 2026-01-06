import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { AdminDetails } from "../component/AdminDetails.jsx";

import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Divider,
  Box,
} from "@mui/material";

export function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const admin = AdminDetails();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Admin login
    if (username === admin.username && password === admin.password) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify({ role: "admin", username: "admin" })
      );

      Swal.fire({
        title: "Admin Login Successful!",
        text: "Welcome Admin!",
        icon: "success",
      }).then(() => navigate("/admin/home"));

      return;
    }

    // User login
    const matchedUser = users.find(
      (u) => u.username === username && u.password === password
    );

    if (matchedUser) {
      localStorage.setItem("currentUser", JSON.stringify(matchedUser));

      Swal.fire({
        title: "Login Successful!",
        text: `Welcome ${username}!`,
        icon: "success",
      }).then(() => navigate("/home"));
    } else {
      Swal.fire("Invalid Credentials", "Please try again.", "error");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-600 via-purple-500 to-pink-500 p-5">

      <Card className="w-full max-w-md shadow-2xl rounded-3xl bg-white/80 backdrop-blur-xl border border-white/20">
        <CardContent className="p-8">

          {/* Header */}
          <Box className="text-center mb-4">
            <Typography variant="h4" className="font-extrabold text-gray-800">
              Welcome Back 👋
            </Typography>
            <Typography className="text-gray-600 mt-1">
              Login to access your dashboard
            </Typography>
          </Box>

          <Divider className="mb-6" />

          {/* Username */}
          <TextField
            fullWidth
            label="Username"
            variant="outlined"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            margin="normal"
            InputProps={{
              className: "rounded-xl bg-white",
            }}
          />

          {/* Password */}
          <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            margin="normal"
            InputProps={{
              className: "rounded-xl bg-white",
            }}
          />

          {/* Login Button */}
          <Button
            variant="contained"
            fullWidth
            onClick={handleLogin}
            className="!bg-indigo-600 hover:!bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-md mt-6 transition-all"
          >
            LOGIN
          </Button>

          {/* Divider Text */}
          <Typography className="text-center text-gray-500 my-4 text-sm">
            Don&apos;t have an account?
          </Typography>

          {/* Register Button */}
          <Button
            variant="outlined"
            fullWidth
            onClick={() => navigate("/register")}
            className="border-indigo-600 text-indigo-600 hover:!bg-indigo-600 hover:!text-white py-3 rounded-xl transition-all"
          >
            CREATE NEW ACCOUNT
          </Button>

          {/* Footer Hint */}
          <Typography className="text-center text-gray-400 text-xs mt-5">
            Admin & User login supported
          </Typography>

        </CardContent>
      </Card>
    </div>
  );
}
