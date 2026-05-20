const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    source: String,
    destination: String,
    date: Date,
    seatNumber: Number,
    bookingId: String
});

module.exports = mongoose.model("Booking", BookingSchema);