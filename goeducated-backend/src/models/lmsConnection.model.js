const mongoose = require("mongoose");

const lmsConnectionSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },

    lmsName: { type: String, required: true },
    lmsType: {
      type: String,
      enum: ["canvas", "moodle", "blackboard", "google_classroom", "schoology", "custom"],
    },
    university: String,

    apiEndpoint: String,
    apiKey: String,
    apiSecret: String,
    accessToken: String,
    refreshToken: String,

    status: {
      type: String,
      enum: ["connected", "disconnected", "error"],
      default: "connected",
    },
    lastSync: Date,

    syncedCourses: [
      {
        lmsCourseId: String,
        courseName: String,
        instructor: String,
        lastSync: Date,
        syncStatus: String,
      },
    ],

    syncSettings: {
      autoSync: { type: Boolean, default: true },
      syncFrequency: { type: String, default: "daily" },
      syncGrades: { type: Boolean, default: true },
      syncAssignments: { type: Boolean, default: true },
      syncContent: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("LMSConnection", lmsConnectionSchema);
