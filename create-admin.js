require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../src/models/User");

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 12) throw new Error("Set ADMIN_EMAIL and a 12+ character ADMIN_PASSWORD in .env");
  const passwordHash = await bcrypt.hash(password, 12);
  await User.findOneAndUpdate({ email: email.toLowerCase() }, {
    name: "PVS Admin", email: email.toLowerCase(), passwordHash, role: "admin"
  }, { upsert: true, new: true });
  console.log(`Admin account ready: ${email}`);
  await mongoose.disconnect();
})().catch(err => { console.error(err); process.exit(1); });
