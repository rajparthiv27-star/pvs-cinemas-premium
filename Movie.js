const mongoose = require("mongoose");
module.exports = mongoose.model("Movie", new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  language: { type: String, default: "Tamil" },
  genre: { type: String, default: "Drama" },
  durationMinutes: { type: Number, default: 120 },
  certificate: { type: String, default: "U/A" },
  posterUrl: { type: String, default: "" },
  synopsis: { type: String, default: "" },
  releaseDate: Date,
  active: { type: Boolean, default: true }
}, { timestamps: true }));
