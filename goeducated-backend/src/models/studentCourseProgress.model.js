const mongoose = require("mongoose");

const studentCourseProgressSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },

    enrollmentDate: { type: Date, default: Date.now },
    lastAccessDate: Date,
    completionDate: Date,

    progress: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["not_started", "in_progress", "completed"],
      default: "not_started",
    },

    moduleProgress: [
      {
        moduleId: String,
        completed: Boolean,
        completionDate: Date,
        lessonProgress: [
          {
            lessonId: String,
            completed: Boolean,
            completionDate: Date,
            timeSpent: Number,
          },
        ],
      },
    ],

    totalTimeSpent: { type: Number, default: 0 },

    quizScores: [
      {
        quizId: String,
        score: Number,
        maxScore: Number,
        attemptDate: Date,
      },
    ],

    assignmentScores: [
      {
        assignmentId: String,
        score: Number,
        maxScore: Number,
        submissionDate: Date,
        feedback: String,
      },
    ],

    finalGrade: Number,
    certificateIssued: { type: Boolean, default: false },
    certificateId: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("StudentCourseProgress", studentCourseProgressSchema);
