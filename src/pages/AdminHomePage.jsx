import React, { useEffect, useState, useRef } from "react";
import AdminNavbar from "../component/AdminNavBar";
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TableContainer,
  TextField,
  Button,
  Chip
} from "@mui/material";

/* Helpers */
const getTodayDate = () => new Date().toISOString().split("T")[0];

const deduplicateBookings = (bookings) => {
  const map = new Map();
  bookings.forEach((b) => {
    const key = `${b.username}-${b.city}-${b.place}-${b.slot}-${b.start}-${b.end}-${b.date}`;
    if (!map.has(key)) map.set(key, b);
  });
  return Array.from(map.values());
};

export default function AdminHomePage() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const hasRun = useRef(false);

  const loadBookings = () => {
    const today = getTodayDate();
    const lastProcessedDate = localStorage.getItem("lastProcessedDate");

    let users = JSON.parse(localStorage.getItem("users")) || [];
    const history =
      JSON.parse(localStorage.getItem("adminHistoryBookings")) || [];

    if (lastProcessedDate && lastProcessedDate !== today) {
      let newHistory = [...history];
      let cleanedUsers = [];

      users.forEach((user) => {
        const todaySlots = [];
        (user.parkingSlots || []).forEach((slot) => {
          if (slot.date && slot.date !== today) {
            newHistory.push({ ...slot, username: user.username });
          } else {
            todaySlots.push(slot);
          }
        });
        cleanedUsers.push({ ...user, parkingSlots: todaySlots });
      });

      localStorage.setItem("adminHistoryBookings", JSON.stringify(newHistory));
      localStorage.setItem("users", JSON.stringify(cleanedUsers));
      localStorage.setItem("lastProcessedDate", today);
      users = cleanedUsers;
    }

    if (!lastProcessedDate) {
      localStorage.setItem("lastProcessedDate", today);
    }

    const finalBookings = users.flatMap((user) =>
      (user.parkingSlots || []).map((slot) => ({
        ...slot,
        username: user.username
      }))
    );

    setBookings(deduplicateBookings(finalBookings));
  };

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;
    loadBookings();
  }, []);

  /* Stats */
  const total = bookings.length;
  const active = bookings.filter((b) => b.status === "active").length;
  const completed = total - active;

  /* Search Filter */
  const filteredBookings = bookings.filter((b) =>
    `${b.username} ${b.city} ${b.place}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <AdminNavbar />

      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-6">
        <Card className="max-w-7xl mx-auto shadow-2xl rounded-3xl bg-white/95">
          <CardContent className="p-8">

            {/* Header */}
            <Typography variant="h4" className="font-bold text-center mb-6">
              Today&apos;s User Bookings
            </Typography>

            {/* Dashboard Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card className="p-4 text-center shadow">
                <Typography variant="h6">Total Bookings</Typography>
                <Typography variant="h4">{total}</Typography>
              </Card>
              <Card className="p-4 text-center shadow">
                <Typography variant="h6">Active</Typography>
                <Typography variant="h4" color="green">
                  {active}
                </Typography>
              </Card>
              <Card className="p-4 text-center shadow">
                <Typography variant="h6">Completed</Typography>
                <Typography variant="h4" color="red">
                  {completed}
                </Typography>
              </Card>
            </div>

            {/* Controls */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <TextField
                label="Search by user / city / place"
                fullWidth
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button variant="contained" onClick={loadBookings}>
                Refresh
              </Button>
            </div>

            {/* Table */}
            {filteredBookings.length === 0 ? (
              <Typography className="text-center text-gray-500 mt-6">
                No bookings found.
              </Typography>
            ) : (
              <TableContainer component={Paper} className="rounded-xl">
                <Table>
                  <TableHead className="bg-gray-200">
                    <TableRow>
                      <TableCell><b>#</b></TableCell>
                      <TableCell><b>User</b></TableCell>
                      <TableCell><b>City</b></TableCell>
                      <TableCell><b>Place</b></TableCell>
                      <TableCell><b>Slot</b></TableCell>
                      <TableCell><b>Start</b></TableCell>
                      <TableCell><b>End</b></TableCell>
                      <TableCell><b>Status</b></TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {filteredBookings.map((b, index) => (
                      <TableRow key={`${b.username}-${b.slot}-${b.start}`}>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{b.username}</TableCell>
                        <TableCell>{b.city}</TableCell>
                        <TableCell>{b.place}</TableCell>
                        <TableCell>Slot {b.slot}</TableCell>
                        <TableCell>{b.start}</TableCell>
                        <TableCell>{b.end}</TableCell>
                        <TableCell>
                          <Chip
                            label={b.status}
                            color={b.status === "active" ? "success" : "error"}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}

          </CardContent>
        </Card>
      </div>
    </>
  );
}
