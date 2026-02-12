const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    assignmentId: { type: String, required: true, unique: true },

    courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    courseName: String,
    moduleId: String,

    title: { type: String, required: true },
    description: String,
    instructions: String,

    dueDate: { type: Date, required: true },
    maxScore: { type: Number, default: 100 },
    weight: { type: Number, default: 1 },

    attachments: [String],
    submissionType: {
      type: String,
      enum: ["file", "text", "url", "quiz"],
    },

    submissions: [
      {
        studentId: mongoose.Schema.Types.ObjectId,
        submissionDate: Date,
        content: String,
        files: [String],
        score: Number,
        feedback: String,
        gradedBy: String,
        gradedDate: Date,
        status: {
          type: String,
          enum: ["submitted", "graded", "returned"],
        },
      },
    ],

    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    status: {
      type: String,
      enum: ["active", "closed", "archived"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assignment", assignmentSchema);
