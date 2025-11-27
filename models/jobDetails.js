const mongoose = require("mongoose");

const JobDetailsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  department: String,
  role: String,
  startDate: String,
});

module.exports = mongoose.model("JobDetails", JobDetailsSchema);
