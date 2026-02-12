const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: true,
      unique: true,
      default: () => `STU-${Date.now()}`,
    },

    enrollmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Enrollment",
    },

    // Authentication
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    mfaEnabled: { type: Boolean, default: false },
    mfaSecret: String,

    // Personal Information
    personalInfo: {
      fullName: String,
      dateOfBirth: Date,
      gender: String,
      phone: String,
      alternatePhone: String,
      photo: String,
    },

    address: {
      street: String,
      city: String,
      state: String,
      country: String,
      postalCode: String,
    },

    education: {
      studentCategory: String,
      currentEducationLevel: String,
    },

    // Academic Info
    academicInfo: {
      gpa: { type: Number, default: 0 },
      creditsCompleted: { type: Number, default: 0 },
      completionRate: { type: Number, default: 0 },
      studyHours: { type: Number, default: 0 },
      attendance: { type: Number, default: 100 },
    },

    // Purchased Courses
    purchasedCourses: [
      {
        courseId: mongoose.Schema.Types.ObjectId,
        courseName: String,
        instructor: String,
        purchaseDate: Date,
        price: Number,
        status: {
          type: String,
          enum: ["active", "completed", "expired"],
          default: "active",
        },
        expiryDate: Date,
        accessLevel: String,
      },
    ],

    // Skills
    skills: [
      {
        name: String,
        level: Number,
        category: String,
        lastUpdated: Date,
      },
    ],

    // Achievements
    achievements: [
      {
        id: String,
        name: String,
        description: String,
        dateEarned: Date,
        icon: String,
      },
    ],

    // Preferences
    preferences: {
      language: { type: String, default: "en" },
      timezone: { type: String, default: "UTC" },
      notifications: {
        email: { type: Boolean, default: true },
        sms: { type: Boolean, default: false },
        push: { type: Boolean, default: true },
      },
      theme: { type: String, default: "light" },
    },

    accountStatus: {
      type: String,
      enum: ["active", "suspended", "inactive"],
      default: "active",
    },

    lastLogin: Date,
    loginHistory: [
      {
        date: Date,
        ip: String,
        device: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
