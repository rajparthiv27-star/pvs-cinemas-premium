const mongoose = require("mongoose");
module.exports = mongoose.model("Show", new mongoose.Schema({
  movie: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true },
  theatre: { type: mongoose.Schema.Types.ObjectId, ref: "Theatre", required: true },
  screenName: { type: String, required: true },
  startsAt: { type: Date, required: true },
  language: { type: String, default: "Tamil" },
  format: { type: String, default: "2D" },
  pricePerSeat: { type: Number, required: true, min: 0 },
  seats: [{
    code: String,
    status: { type: String, enum: ["available", "booked"], default: "available" }
  }],
  active: { type: Boolean, default: true }
}, { timestamps: true }));
