import React, { useState } from "react";
import Swal from "sweetalert2";
import { cityData } from "../data/CityData";
import UserNavbar from "../component/UserNavBar";

import {
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Grid,
  Typography,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Divider
} from "@mui/material";

export function UserParking() {
  const [city, setCity] = useState("");
  const [places, setPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState("");
  const [slots, setSlots] = useState([]);

  const [open, setOpen] = useState(false);
  const [slotInfo, setSlotInfo] = useState(null);

  // Booking form state
  const [form, setForm] = useState({
    name: "",
    phone: "",
    start: "",
    end: ""
  });

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  let allUsers = JSON.parse(localStorage.getItem("users")) || [];

  /* ---------------- CITY CHANGE ---------------- */
  const handleCityChange = (value) => {
    setCity(value);
    setPlaces(cityData[value] || []);
    setSelectedPlace("");
    setSlots([]);
  };

  /* ---------------- PLACE CHANGE ---------------- */
  const handlePlaceChange = (value) => {
    setSelectedPlace(value);

    const placeInfo = places.find((p) => p.name === value);
    const totalSlots = placeInfo?.slots || 0;

    const allBookings = allUsers.flatMap((u) => u.parkingSlots || []);

    const newSlots = Array.from({ length: totalSlots }, (_, i) => ({
      slot: i + 1,
      available: !allBookings.some(
        (b) =>
          b.city === city &&
          b.place === value &&
          b.slot === i + 1 &&
          b.status === "active"
      )
    }));

    setSlots(newSlots);
  };

  /* ---------------- SLOT CLICK ---------------- */
  const handleSlotClick = (slot) => {
    if (!slot.available) {
      Swal.fire("Unavailable", "This slot is already booked.", "error");
      return;
    }
    setSlotInfo(slot);
    setOpen(true);
  };

  /* ---------------- BOOKING SUBMIT ---------------- */
  const handleBookingSubmit = () => {
    const { name, phone, start, end } = form;

    if (!name || !phone || !start || !end) {
      Swal.fire("Missing Fields", "Please fill all fields.", "warning");
      return;
    }

    if (!/^[a-zA-Z\s]+$/.test(name)) {
      Swal.fire("Invalid Name", "Name must contain only alphabets.", "error");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      Swal.fire("Invalid Phone", "Phone number must be 10 digits.", "error");
      return;
    }

    if (new Date(end) <= new Date(start)) {
      Swal.fire(
        "Invalid Time",
        "End time must be after Start time.",
        "error"
      );
      return;
    }

    const newBooking = {
      city,
      place: selectedPlace,
      slot: slotInfo.slot,
      name,
      phone,
      start,
      end,
      date: new Date().toISOString().split("T")[0],
      status: "active"
    };

    currentUser.parkingSlots = currentUser.parkingSlots || [];
    currentUser.parkingSlots.push(newBooking);

    allUsers = allUsers.map((u) =>
      u.username === currentUser.username ? currentUser : u
    );

    localStorage.setItem("users", JSON.stringify(allUsers));
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    setForm({ name: "", phone: "", start: "", end: "" });
    setOpen(false);

    Swal.fire("Booked!", "Your parking slot is reserved.", "success");
    handlePlaceChange(selectedPlace);
  };

  return (
    <>
      <UserNavbar />

      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-8 flex flex-col items-center">

        <Typography variant="h4" className="text-white font-extrabold mb-10">
          Smart Parking Reservation
        </Typography>

        <Card className="w-full max-w-3xl shadow-2xl rounded-3xl bg-white/40 backdrop-blur-xl">
          <CardContent className="p-8">

            {/* CITY */}
            <FormControl fullWidth margin="normal">
              <InputLabel>Select City</InputLabel>
              <Select
                value={city}
                label="Select City"
                onChange={(e) => handleCityChange(e.target.value)}
              >
                {Object.keys(cityData).map((c) => (
                  <MenuItem key={c} value={c}>{c}</MenuItem>
                ))}
              </Select>
            </FormControl>

            {/* PLACE */}
            {places.length > 0 && (
              <FormControl fullWidth margin="normal">
                <InputLabel>Select Place</InputLabel>
                <Select
                  value={selectedPlace}
                  label="Select Place"
                  onChange={(e) => handlePlaceChange(e.target.value)}
                >
                  {places.map((p) => (
                    <MenuItem key={p.name} value={p.name}>{p.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}

            <Divider className="my-6" />

            {/* SLOTS */}
            <Grid container spacing={3}>
              {slots.map((slot, index) => (
                <Grid item xs={6} sm={4} key={index}>
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() => handleSlotClick(slot)}
                    className={`py-6 rounded-2xl font-bold
                      ${slot.available
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-red-500 opacity-70"}`}
                  >
                    SLOT {slot.slot}
                  </Button>
                </Grid>
              ))}
            </Grid>

          </CardContent>
        </Card>
      </div>

      {/* BOOKING DIALOG */}
      <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{ className: "rounded-3xl p-2" }}>
        <DialogTitle>Book Slot {slotInfo?.slot}</DialogTitle>

        <DialogContent className="space-y-4">

          {/* NAME */}
          <TextField
            label="Your Name"
            fullWidth
            value={form.name}
            onChange={(e) => {
              const value = e.target.value;
              if (/^[a-zA-Z\s]*$/.test(value)) {
                setForm({ ...form, name: value });
              }
            }}
            helperText="Only alphabets allowed"
          />

          {/* PHONE */}
          <TextField
            label="Phone Number"
            fullWidth
            value={form.phone}
            onChange={(e) => {
              const value = e.target.value;
              if (/^\d{0,10}$/.test(value)) {
                setForm({ ...form, phone: value });
              }
            }}
            helperText="Enter 10 digit phone number"
          />

          {/* START TIME */}
          <TextField
            type="datetime-local"
            label="Start Time"
            fullWidth
            InputLabelProps={{ shrink: true }}
            value={form.start}
            onChange={(e) => setForm({ ...form, start: e.target.value })}
          />

          {/* END TIME */}
          <TextField
            type="datetime-local"
            label="End Time"
            fullWidth
            InputLabelProps={{ shrink: true }}
            value={form.end}
            onChange={(e) => {
              const endTime = e.target.value;
              if (form.start && new Date(endTime) <= new Date(form.start)) {
                Swal.fire(
                  "Invalid End Time",
                  "End time must be after Start time.",
                  "warning"
                );
                return;
              }
              setForm({ ...form, end: endTime });
            }}
          />

        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)} color="error">
            Cancel
          </Button>
          <Button variant="contained" onClick={handleBookingSubmit}>
            Book Now
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
