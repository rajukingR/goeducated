const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  courseName: {
    type: String,
    required: true,
  },
  courseCategory: {
    type: String,
    required: true,
  },
  subCategories: {
    type: [String],
    default: [],
  },
  courseDescription: {
    type: String,
    required: true,
  },
  courseShortDescription: {
    type: String,
  },
  courseThumbnail: {
    type: String, // single main image
  },
courseImage: {
  type: String,
},
courseVideo: {
  type: String,
},

  whatTheyLearn: {
    type: [String],
  },
  courseRequirement: {
    type: [String],
  },
  typeOfCourse: {
    type: String,
  },
  coursePrices: {
    type: {
      courseFees: {
        type: String
      },
      examFees: {
        type: String
      },
      fullYearFee: {
        type: String
      },
      oneTimeRegistrationFee: {
        type: String
      },
      totalFee: {
        type: String
      },
    },
    default: {},
  },
  courseDuration: {
    type: String,
  },
  courseYoutubeLink: {
    type: String,
  },
  courseSeats: {
    type: String,
  },
  courseSemesters: {
    type: String,
  },
  courseCurriculum: {
    type: String,
  },
  lastDateForAdmission: {
    type: Date,
  },
  lessons: {
    type: String,
  },
  trainerName: {
    type: String,
  },
  courseStartDate: {
    type: Date,
  },
  courseEndDate: {
    type: Date,
  },
  certifications: {
    type: String,
  },
  courseLanguague: {
    type: String,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  popular: {
    type: Number,
    default: 0,
  },
  LastUpdated: {
    type: Date,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Course = mongoose.model("course", courseSchema);
module.exports = Course;