const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
  // Personal Details
  fullName: {
    type: String,
    required: true,
  },
  dateOfBirth: {
    type: Date,
    required: true,
  },
  gender: {
    type: String,
    enum: ["male", "female", "other"],
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  pincode: {
    type: String,
    required: true,
  },

  // Parent/Guardian Details
  parentName: {
    type: String,
    required: true,
  },
  parentEmail: {
    type: String,
  },
  parentMobile: {
    type: String,
    required: true,
  },
  parentOccupation: {
    type: String,
  },

  // Education Details
  previousEducation: {
    type: String,
  },
  institutionName: {
    type: String,
    required: true,
  },
  yearOfPassing: {
    type: String,
    required: true,
  },

  // Course & Fee Details
  selectedCourse: {
    type: String,
    required: true,
  },
  preferredBatch: {
    type: String,
    required: true,
  },
  paymentPlan: {
    type: String,
  },
  feeAmount: {
    type: Number,
    required: true,
  },
userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
},


  // File Uploads (URLs or paths)
  photo: {
    type: String,
  },
  idProof: {
    type: String,
  },
  educationalCertificates: {
    type: String,
  },

  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now,
  },
  lastUpdated: {
    type: Date,
    default: Date.now,
  },
});

const Enrollment = mongoose.model("enrollment", enrollmentSchema);

module.exports = Enrollment;
