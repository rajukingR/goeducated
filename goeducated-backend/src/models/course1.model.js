const mongoose = require("mongoose");

// Reusable Lesson Schema
const lessonSchema = new mongoose.Schema({
  lessonId: String,
  title: String,
  type: {
    type: String,
    enum: ["video", "reading", "quiz", "assignment"],
  },
  duration: String,
  content: String,
  videoUrl: String,
  resources: [String],
});

// Reusable Module Schema
const moduleSchema = new mongoose.Schema({
  moduleId: String,
  title: String,
  description: String,
  order: Number,
  lessons: [lessonSchema],
});

// Main Student Course Schema
const studentCourseSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "student",
      required: true,
    },

    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "course",
      required: true,
    },

    // -----------------------------
    // FULL COURSE DETAILS COPIED HERE
    // -----------------------------
    courseDetails: {
      courseId: String,
      title: String,
      description: String,
      instructor: String,
      instructorEmail: String,
      courseThumbnail: String,
      category: String,
      level: {
        type: String,
        enum: ["Beginner", "Intermediate", "Advanced", "Professional"],
      },
      duration: String,
      price: Number,
      currency: { type: String, default: "USD" },

      modules: [moduleSchema],

      prerequisites: [String],
      learningOutcomes: [String],
      tags: [String],
      language: String,

      lastUpdated: Date,
      publishedDate: Date,
      enrollmentCount: Number,
      rating: Number,

      reviews: [
        {
          studentId: mongoose.Schema.Types.ObjectId,
          rating: Number,
          comment: String,
          date: Date,
        },
      ],

      status: {
        type: String,
        enum: ["draft", "published", "archived"],
      },
    },

    // -----------------------------
    // STUDENT PROGRESS FIELDS
    // -----------------------------
    progress: {
      type: Number,
      default: 0, // percent
    },

    completedLessons: [
      {
        moduleId: String,
        lessonId: String,
        completedAt: { type: Date, default: Date.now },
      },
    ],

    startedAt: { type: Date, default: Date.now },
    completedAt: Date,
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.studentCourse ||
  mongoose.model("studentCourse", studentCourseSchema);
