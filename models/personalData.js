const mongoose = require("mongoose");

const PersonalDataSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  address: String,
  phone: String,
  dob: String,
});

module.exports = mongoose.model("PersonalData", PersonalDataSchema);
