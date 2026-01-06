import React, { useState, useEffect } from "react";
import UserNavbar from "../component/UserNavBar";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Divider
} from "@mui/material";
import Swal from "sweetalert2";

export function ProfilePage() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [originalUsername, setOriginalUsername] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      setName(currentUser.username);
      setPassword(currentUser.password);
      setOriginalUsername(currentUser.username); // 🔑 stable reference
    }
  }, []);

  const handleUpdate = () => {
    if (!name || !password) {
      Swal.fire("Missing Fields", "Please fill all fields.", "warning");
      return;
    }

    if (password.length < 4) {
      Swal.fire(
        "Weak Password",
        "Password must be at least 4 characters long.",
        "warning"
      );
      return;
    }

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (!currentUser) return;

    // Update current user
    const updatedUser = {
      ...currentUser,
      username: name,
      password: password
    };

    // Update user in users list SAFELY
    users = users.map((u) =>
      u.username === originalUsername ? updatedUser : u
    );

    // Save back
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));
    localStorage.setItem("users", JSON.stringify(users));

    setOriginalUsername(name);

    Swal.fire({
      title: "Profile Updated!",
      text: "Your account details have been successfully updated.",
      icon: "success"
    });
  };

  return (
    <>
      <UserNavbar />

      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-500 to-pink-500 flex justify-center items-center p-5">
        <Card className="w-full max-w-lg shadow-2xl rounded-3xl bg-white/70 backdrop-blur-xl border border-white/20">
          <CardContent className="p-8">

            <Typography
              variant="h4"
              className="text-center font-bold text-gray-800 mb-4"
            >
              User Profile
            </Typography>

            <Divider className="mb-6" />

            {/* Username */}
            <TextField
              fullWidth
              label="Username"
              variant="outlined"
              value={name}
              onChange={(e) => setName(e.target.value)}
              margin="normal"
              InputProps={{
                className: "rounded-xl bg-white"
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
                className: "rounded-xl bg-white"
              }}
            />

            {/* Update Button */}
            <Button
              variant="contained"
              fullWidth
              onClick={handleUpdate}
              className="!bg-indigo-600 hover:!bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-md mt-6 transition-all duration-300"
            >
              Update Profile
            </Button>

          </CardContent>
        </Card>
      </div>
    </>
  );
}
