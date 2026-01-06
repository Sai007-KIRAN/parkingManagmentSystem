import { Card, CardContent, Typography, Divider } from "@mui/material";
import AdminNavbar from "../component/AdminNavBar.jsx";

export default function AdminProfilePage() {
  const admin = JSON.parse(localStorage.getItem("currentUser")) || {
    username: "Admin",
    email: "admin@parking.com",
    role: "admin"
  };

  return (
    <>
      <AdminNavbar />

      <div className="min-h-screen flex justify-center items-start bg-gradient-to-br from-gray-900 to-gray-700 p-6">

        <Card className="w-full max-w-md mt-10 shadow-2xl rounded-3xl bg-white/90 backdrop-blur-xl">
          <CardContent className="p-8">

            <Typography
              variant="h5"
              className="font-bold text-center text-gray-800 mb-4"
            >
              Admin Profile
            </Typography>

            <Divider className="mb-6" />

            <div className="space-y-4 text-gray-700">

              <div className="flex justify-between">
                <span className="font-semibold">Name</span>
                <span>{admin.username}</span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold">Email</span>
                <span>{admin.email || "admin@parking.com"}</span>
              </div>

              <div className="flex justify-between">
                <span className="font-semibold">Role</span>
                <span className="capitalize">{admin.role}</span>
              </div>

            </div>

          </CardContent>
        </Card>

      </div>
    </>
  );
}
