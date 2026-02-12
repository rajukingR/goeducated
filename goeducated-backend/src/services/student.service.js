// src/services/student.service.js

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const Student = require("../models/student.model");
const Course = require("../models/course1.model");
const StudentCourseProgress = require("../models/studentCourseProgress.model");
const Assignment = require("../models/assignment.model");
const Notification = require("../models/notification.model");
const Payment = require("../models/payment.model");
const LMSConnection = require("../models/lmsConnection.model");
const StudentEnrollment = require("../models/studentenrollment.model");
const StudentCourse = require("../models/studentCourse.model");
const User = require("../models/user.model.js");

// ======================================================
// Helper
// ======================================================
const getTimeAgo = (date) => {
  const seconds = Math.floor((new Date() - date) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";

  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";

  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";

  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";

  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " minutes ago";

  return Math.floor(seconds) + " seconds ago";
};

// ===============================
// 1️⃣ AUTH — REGISTER
// ===============================
const studentRegister = async ({
  email,
  password,
  enrollmentId
}) => {
  try {
    const exists = await Student.findOne({
      email
    });
    if (exists) {
      return {
        status: 400,
        success: false,
        message: "Email already exists"
      };
    }

    // We only use enrollment to prefill initial data
    const enrollment = await StudentEnrollment.findById(enrollmentId);
    if (!enrollment) {
      return {
        status: 404,
        success: false,
        message: "Enrollment not found"
      };
    }

    const hashed = await bcrypt.hash(password, 10);

    const student = await Student.create({
      email,
      password: hashed,

      personalInfo: {
        fullName: enrollment.fullName,
        dateOfBirth: enrollment.dateOfBirth,
        gender: enrollment.gender,
        phone: enrollment.phone,
        alternatePhone: enrollment.alternatePhone || "",
        photo: enrollment.photo || null
      },

      address: {
        street: enrollment.address,
        city: enrollment.city,
        state: enrollment.state,
        country: enrollment.country,
        postalCode: enrollment.postalCode
      },

      education: {
        studentCategory: enrollment.studentCategory,
        currentEducationLevel: enrollment.currentEducationLevel
      }
    });

    const token = jwt.sign({
        type: "STUDENT",
        studentId: student._id,
        email: student.email
      },
      process.env.SECRET_KEY, {
        expiresIn: "7d"
      }
    );

    return {
      status: 201,
      success: true,
      message: "Registered successfully",
      data: {
        studentId: student._id,
        token
      }
    };

  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};


// ===============================
// 2️⃣ AUTH — LOGIN
// ===============================
const studentLogin = async ({
  email,
  password
}, req) => {
  try {
    const student = await Student.findOne({
      email
    });
    if (!student) {
      return {
        status: 401,
        success: false,
        message: "Invalid credentials"
      };
    }

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return {
        status: 401,
        success: false,
        message: "Invalid credentials"
      };
    }

    student.lastLogin = new Date();
    student.loginHistory.push({
      date: new Date(),
      ip: req.ip,
      device: req.headers["user-agent"],
    });
    await student.save();

    const token = jwt.sign({
        type: "STUDENT",
        studentId: student._id,
        email: student.email
      },
      process.env.SECRET_KEY, {
        expiresIn: "7d"
      }
    );

    return {
      status: 200,
      success: true,
      message: "Login successful",
      data: {
        studentId: student._id,
        token,
        student: {
          name: student.personalInfo.fullName,
          email: student.email,
          photo: student.personalInfo.photo,
        },
      },
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

// ===============================
const studentGetProfile = async (studentId) => {
  try {
    if (!studentId) {
      return {
        status: 403,
        success: false,
        message: "Invalid student token",
      };
    }

    const student = await Student.findById(studentId);

    if (!student) {
      return {
        status: 404,
        success: false,
        message: "Student not found",
      };
    }

    return {
      status: 200,
      success: true,
      data: student,
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message,
    };
  }
};



// ===============================
// 4️⃣ PROFILE — UPDATE
// ===============================
const studentProfileUpdate = async (studentId, updates) => {
  try {
    const allowed = ["personalInfo", "address", "preferences"];
    const student = await Student.findById(studentId);

    Object.keys(updates).forEach((key) => {
      if (allowed.includes(key)) {
        student[key] = {
          ...(student[key] || {}),
          ...updates[key]
        };
      }
    });

    student.updatedAt = new Date();
    await student.save();

    return {
      status: 200,
      success: true,
      message: "Updated",
      data: student
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

// ===============================
// 5️⃣ COURSES — LIST
// ===============================
const studentGetCourses = async (studentId, query) => {
  try {
    const student = await Student.findById(studentId);
    const user = await User.findOne({
      email: student.email
    });

    const sid = new mongoose.Types.ObjectId(user._id);

    const studentCourses = await StudentCourse.find({
      studentId: sid
    });

    if (studentCourses.length === 0) {
      return {
        status: 200,
        success: true,
        data: []
      };
    }

    // 2️⃣ Transform the output
    const detailed = studentCourses.map((sc) => {
      return {
        _id: sc.courseId,
        title: sc.courseDetails?.title || "",
        instructor: sc.courseDetails?.trainerName || "",
        courseThumbnail: sc.courseDetails?.courseThumbnail || "",
        courseCategory: sc.courseDetails?.category || "",
        typeOfCourse: sc.courseDetails?.typeOfCourse || "",
        courseDuration: sc.courseDetails?.duration || "",
        purchaseDate: sc.createdAt,
        status: "active",
        progress: sc.progress || 0,
        grade: sc.finalGrade || null
      };
    });

    return {
      status: 200,
      success: true,
      data: detailed
    };

  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};





// ===============================
// 6️⃣ COURSES — SINGLE
// ===============================
const studentGetById = async (studentId, courseId) => {
  try {
    const course = await Course.findById(courseId);
    const progress = await StudentCourseProgress.findOne({
      studentId,
      courseId
    });

    if (!course) {
      return {
        status: 404,
        success: false,
        message: "Course not found"
      };
    }

    return {
      status: 200,
      success: true,
      data: {
        course,
        progress
      },
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

// ===============================
// 7️⃣ COURSE — PROGRESS UPDATE
// src/services/student.service.js - Update the progress function

const studentCourseProgressUpdate = async (studentId, courseId, body) => {
  try {
    const {
      moduleId,
      lessonId,
      timeSpent = 0
    } = body;

    // ✅ Validate required fields
    if (!moduleId || !lessonId) {
      return {
        status: 400,
        success: false,
        message: "moduleId and lessonId are required"
      };
    }

    // ✅ Validate courseId is a valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return {
        status: 400,
        success: false,
        message: "Invalid course ID format"
      };
    }

    let progress = await StudentCourseProgress.findOne({
      studentId,
      courseId
    });

    if (!progress) {
      progress = new StudentCourseProgress({
        studentId,
        courseId,
        status: "in_progress",
      });
    }

    let moduleProgress = progress.moduleProgress.find((m) => m.moduleId === moduleId);

    if (!moduleProgress) {
      progress.moduleProgress.push({
        moduleId,
        completed: false,
        lessonProgress: [],
      });

      moduleProgress = progress.moduleProgress.find((m) => m.moduleId === moduleId);
    }

    let lessonProgress = moduleProgress.lessonProgress.find((l) => l.lessonId === lessonId);

    if (!lessonProgress) {
      moduleProgress.lessonProgress.push({
        lessonId,
        completed: true,
        completionDate: new Date(),
        timeSpent,
      });
    } else {
      lessonProgress.completed = true;
      lessonProgress.timeSpent += timeSpent;
      lessonProgress.completionDate = new Date();
    }

    progress.totalTimeSpent += timeSpent;
    progress.lastAccessDate = new Date();

    await progress.save();

    return {
      status: 200,
      success: true,
      message: "Progress updated successfully",
      data: progress
    };
  } catch (err) {
    console.error("Progress update error:", err);
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

// ===============================
// 8️⃣ ASSIGNMENTS — LIST
// ===============================
const studentGetAssignments = async (studentId) => {
  try {
    const student = await Student.findById(studentId);
    const courseIds = student.purchasedCourses.map((c) => c.courseId);

    const assignments = await Assignment.find({
      courseId: {
        $in: courseIds
      }
    });

    const list = assignments.map((a) => {
      const submission = a.submissions.find((s) => s.studentId.toString() === studentId);

      return {
        assignmentId: a.assignmentId,
        title: a.title,
        courseName: a.courseName,
        dueDate: a.dueDate,
        status: submission ? submission.status : "pending",
        score: submission?.score,
      };
    });

    return {
      status: 200,
      success: true,
      data: list
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

// ===============================
// 9️⃣ ASSIGNMENT — SUBMIT
// ===============================
const studentSubmitAssignment = async (studentId, assignmentId, body) => {
  try {
    const assignment = await Assignment.findOne({
      assignmentId
    });

    if (!assignment)
      return {
        status: 404,
        success: false,
        message: "Assignment not found"
      };

    const exists = assignment.submissions.find(
      (s) => s.studentId.toString() === studentId
    );

    if (exists)
      return {
        status: 400,
        success: false,
        message: "Already submitted"
      };

    assignment.submissions.push({
      studentId,
      submissionDate: new Date(),
      content: body.content,
      files: body.files || [],
      status: "submitted",
    });

    await assignment.save();

    await Notification.create({
      studentId,
      type: "assignment",
      title: "Assignment Submitted",
      message: `You submitted "${assignment.title}"`,
    });

    return {
      status: 200,
      success: true,
      message: "Submitted"
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

// ===============================
// 🔟 NOTIFICATIONS
// ===============================
const studentGetNotifications = async (studentId) => {
  try {
    const notes = await Notification.find({
      studentId
    }).sort({
      createdAt: -1
    });
    notes.forEach((n) => (n.timeAgo = getTimeAgo(n.createdAt)));

    return {
      status: 200,
      success: true,
      data: notes
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

const studentMarkNotificationRead = async (notificationId) => {
  try {
    await Notification.findByIdAndUpdate(notificationId, {
      read: true
    });
    return {
      status: 200,
      success: true,
      message: "Marked as read"
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

// ===============================
// 1️⃣1️⃣ PAYMENTS — LIST
// ===============================
const studentGetPayments = async (studentId) => {
  try {
    const payments = await Payment.find({
      studentId
    }).sort({
      createdAt: -1
    });
    return {
      status: 200,
      success: true,
      data: payments
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

// ===============================
// 1️⃣2️⃣ COURSE PURCHASE
// ===============================
const studentPurchaseCourse = async (studentId, body) => {
  try {
    const {
      courseId,
      paymentMethod,
      transactionId
    } = body;

    const course = await Course.findById(courseId);
    if (!course) return {
      status: 404,
      success: false,
      message: "Course not found"
    };

    const student = await Student.findById(studentId);

    const payment = await Payment.create({
      paymentId: `PAY-${Date.now()}`,
      studentId,
      amount: course.price,
      type: "course_purchase",
      paymentMethod,
      transactionId,
      courseId,
      courseName: course.title,
      status: "completed",
    });

    student.purchasedCourses.push({
      courseId,
      courseName: course.title,
      instructor: course.instructor,
      purchaseDate: new Date(),
      price: course.price,
      status: "active",
    });

    await student.save();

    await StudentCourseProgress.create({
      studentId,
      courseId,
      status: "not_started",
    });

    return {
      status: 200,
      success: true,
      message: "Course purchased successfully",
      data: payment,
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

// ===============================
// 1️⃣3️⃣ LMS CONNECTIONS
// ===============================
const studentGetLMSConnections = async (studentId) => {
  try {
    const conns = await LMSConnection.find({
      studentId
    });
    conns.forEach((c) => (c.lastSyncAgo = getTimeAgo(c.lastSync)));

    return {
      status: 200,
      success: true,
      data: conns
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

const studentAddLMSConnection = async (studentId, body) => {
  try {
    const conn = await LMSConnection.create({
      studentId,
      ...body,
      status: "connected",
      lastSync: new Date(),
    });

    return {
      status: 200,
      success: true,
      message: "Connected successfully",
      data: conn,
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

const studentLMSConnection = async (studentId, connectionId) => {
  try {
    const conn = await LMSConnection.findById(connectionId);
    if (!conn) {
      return {
        status: 404,
        success: false,
        message: "Connection not found"
      };
    }

    conn.lastSync = new Date();
    await conn.save();

    return {
      status: 200,
      success: true,
      message: "Synced successfully",
      data: conn,
    };
  } catch (err) {
    return {
      status: 500,
      success: false,
      message: err.message
    };
  }
};

// ======================================================
// EXPORT ALL FUNCTIONS
// ======================================================
module.exports = {
  studentRegister,
  studentLogin,
  studentGetProfile,
  studentProfileUpdate,
  studentGetCourses,
  studentGetById,
  studentCourseProgressUpdate,
  studentGetAssignments,
  studentSubmitAssignment,
  studentGetNotifications,
  studentMarkNotificationRead,
  studentGetPayments,
  studentPurchaseCourse,
  studentGetLMSConnections,
  studentAddLMSConnection,
  studentLMSConnection,
};