const mongoose = require("mongoose");
module.exports = mongoose.model("Theatre", new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, default: "Chennai" },
  address: { type: String, default: "" },
  screens: [{ name: String, seatRows: { type: Number, default: 8 }, seatsPerRow: { type: Number, default: 10 } }],
  active: { type: Boolean, default: true }
}, { timestamps: true }));
