import React, { useEffect, useState } from "react";
import UserNavbar from "../component/UserNavBar";
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Divider,
  TextField,
  Chip,
  Button
} from "@mui/material";

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) return;

    const now = new Date();

    // ✅ Completed bookings only
    const completedBookings = (currentUser.parkingSlots || []).filter(
      (booking) => new Date(booking.end) < now
    );

    setHistory(completedBookings);
  }, []);

  const handleClearHistory = () => {
    if (!window.confirm("Clear all completed booking history?")) return;

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) return;

    currentUser.parkingSlots = (currentUser.parkingSlots || []).filter(
      (booking) => new Date(booking.end) >= new Date()
    );

    localStorage.setItem("currentUser", JSON.stringify(currentUser));
    setHistory([]);
  };

  const filteredHistory = history.filter((h) =>
    `${h.city} ${h.place}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <UserNavbar />

      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6 flex justify-center">
        <Card className="w-full max-w-6xl shadow-2xl rounded-3xl bg-white/90 backdrop-blur-xl">
          <CardContent className="p-8">

            <Typography
              variant="h4"
              className="text-center font-bold text-gray-800 mb-2"
            >
              Parking History
            </Typography>

            <Typography className="text-center text-gray-600 mb-6">
              Completed parking bookings
            </Typography>

            <Divider className="mb-6" />

            {/* Controls */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <TextField
                fullWidth
                label="Search by city or place"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {history.length > 0 && (
                <Button
                  variant="contained"
                  color="error"
                  onClick={handleClearHistory}
                >
                  Clear History
                </Button>
              )}
            </div>

            {/* Table / Empty State */}
            {filteredHistory.length === 0 ? (
              <Typography className="text-center text-gray-500 text-lg mt-8">
                No completed parking history found.
              </Typography>
            ) : (
              <TableContainer
                component={Paper}
                className="rounded-2xl shadow-md"
              >
                <Table>
                  <TableHead className="bg-indigo-600">
                    <TableRow>
                      <TableCell className="!text-white !font-bold">#</TableCell>
                      <TableCell className="!text-white !font-bold">City</TableCell>
                      <TableCell className="!text-white !font-bold">Place</TableCell>
                      <TableCell className="!text-white !font-bold">Slot</TableCell>
                      <TableCell className="!text-white !font-bold">Start</TableCell>
                      <TableCell className="!text-white !font-bold">End</TableCell>
                      <TableCell className="!text-white !font-bold">Status</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {filteredHistory.map((item, index) => (
                      <TableRow
                        key={index}
                        className="hover:bg-gray-100 transition"
                      >
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{item.city}</TableCell>
                        <TableCell>{item.place}</TableCell>
                        <TableCell>Slot {item.slot}</TableCell>
                        <TableCell>{item.start}</TableCell>
                        <TableCell>{item.end}</TableCell>
                        <TableCell>
                          <Chip label="Completed" color="success" />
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
