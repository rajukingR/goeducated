const mongoose = require("mongoose");
const enquirySchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  mobileNo: {
    type: String,
    required: true,
  },
  courseOfInterest: {
    type: String,
    required: true,
  },

  message: {
    type: String,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Enquiry = mongoose.model("enquiry", enquirySchema);

module.exports = Enquiry;
