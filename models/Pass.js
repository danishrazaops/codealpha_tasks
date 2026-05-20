const mongoose = require("mongoose");

const PassSchema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    passType: String,
    route: String,
    price: Number,
    validTill: Date,
    passId: String
});

module.exports = mongoose.model("Pass", PassSchema);