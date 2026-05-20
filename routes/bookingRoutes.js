const express = require("express");
const { v4: uuidv4 } = require("uuid");
const Booking = require("../models/Booking");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/book", auth, async(req, res) => {

    try {

        const {
            source,
            destination,
            date,
            seatNumber
        } = req.body;

        const seatExists = await Booking.findOne({
            date,
            seatNumber
        });

        if(seatExists) {
            return res.status(400).json({
                msg: "Seat already booked"
            });
        }

        const booking = new Booking({
            userId: req.user.id,
            source,
            destination,
            date,
            seatNumber,
            bookingId: uuidv4()
        });

        await booking.save();

        res.json({
            msg: "Booking successful",
            booking
        });

    } catch(err) {
        res.status(500).send("Server Error");
    }
});

module.exports = router;