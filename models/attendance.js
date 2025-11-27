const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: String,
  status: { type: String, enum: ["present", "absent"], required: true },
});

module.exports = mongoose.model("Attendance", AttendanceSchema);
