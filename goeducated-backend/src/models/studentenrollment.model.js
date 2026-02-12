const mongoose = require("mongoose");

const studentEnrollmentSchema = new mongoose.Schema({

  applicationId: {
    type: String,
    required: true,
    unique: true, // ✅ ensures no duplicates
  },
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
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  alternatePhone: {
    type: String,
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
  country: {
    type: String,
    required: true,
  },
  postalCode: {
    type: String,
    required: true,
  },

  // Emergency Contact Details
  emergencyContactName: {
    type: String,
  },
  emergencyContactRelation: {
    type: String,
  },
  emergencyContactPhone: {
    type: String,
  },

  // Education Details
  studentCategory: {
    type: String,
    required: true,
  },
  currentEducationLevel: {
    type: String,
  },
  highSchoolName: {
    type: String,
  },
  highSchoolBoard: {
    type: String,
  },
  highSchoolYear: {
    type: String,
  },
  highSchoolPercentage: {
    type: String,
  },
  preUniversityName: {
    type: String,
  },
  preUniversityBoard: {
    type: String,
  },
  preUniversityYear: {
    type: String,
  },
  preUniversityPercentage: {
    type: String,
  },
  preUniversityStream: {
    type: String,
  },
  ugCollegeName: {
    type: String,
  },
  ugUniversity: {
    type: String,
  },
  ugDegree: {
    type: String,
  },
  ugSpecialization: {
    type: String,
  },
  ugYear: {
    type: String,
  },
  ugCGPA: {
    type: String,
  },
  pgCollegeName: {
    type: String,
  },
  pgUniversity: {
    type: String,
  },
  pgDegree: {
    type: String,
  },
  pgSpecialization: {
    type: String,
  },
  pgYear: {
    type: String,
  },
  pgCGPA: {
    type: String,
  },

  // Professional Details
  isWorking: {
    type: String,
  },
  companyName: {
    type: String,
  },
  designation: {
    type: String,
  },
  yearsOfExperience: {
    type: String,
  },
  currentSalary: {
    type: String,
  },
  industry: {
    type: String,
  },

  // Course & Fee Details
  interestedCourse: {
    type: String,
    required: true,
  },
  preferredBatch: {
    type: String,
  },
  learningMode: {
    type: String,
    required: true,
  },
  courseLevel: {
    type: String,
  },
  feeAmount: {
    type: String,
  },


  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "course", // References the 'Course' model
    default: null,
  },
  courseDuration: {
    type: String,
    default: "",
  },
  
  // Additional Information
  howDidYouHear: {
    type: String,
  },
  previousOnlineCourses: {
    type: String,
  },
  goals: {
    type: String,
  },
  specialRequirements: {
    type: String,
  },

  // Consent
  termsAccepted: {
    type: Boolean,
    required: true,
  },
  dataPrivacyAccepted: {
    type: Boolean,
    required: true,
  },

  // File Uploads (URLs or paths)
  photo: {
    type: String,
  },
  idProof: {
    type: String,
  },
  highSchoolCertificate: {
    type: String,
  },
  preUniversityCertificate: {
    type: String,
  },
  ugCertificate: {
    type: String,
  },
  pgCertificate: {
    type: String,
  },
  experienceLetter: {
    type: String,
  },

  // User Reference
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

   status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"], // restricts allowed values
    default: "Pending", // sets default to Pending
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

const StudentEnrollment = mongoose.model("studentenrollment", studentEnrollmentSchema);

module.exports = StudentEnrollment;