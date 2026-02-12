const express = require("express");
const router = express.Router();
const studentController = require("../controller/student.controller");
const { authenticate } = require("../middleware/auth.middleware");

// Public
router.post("/register", studentController.studentRegister);
router.post("/login", studentController.studentLogin);

// Protected
router.get("/profile", authenticate, studentController.studentGetProfile);
router.put("/profile", authenticate, studentController.studentProfileUpdate);
router.get("/courses", authenticate, studentController.studentGetCourses);
router.get("/courses/:courseId", authenticate, studentController.studentGetById);
router.post("/courses/:courseId/progress", authenticate, studentController.studentCourseProgressUpdate);
router.get("/assignments", authenticate, studentController.studentGetAssignments);
router.post("/assignments/:assignmentId/submit", authenticate, studentController.studentSubmitAssignment);
router.get("/notifications", authenticate, studentController.studentGetNotifications);
router.post("/notifications/:notificationId/read", authenticate, studentController.studentMarkNotificationRead);
router.get("/payments", authenticate, studentController.studentGetPayments);
router.post("/purchase-course", authenticate, studentController.studentPurchaseCourse);
router.get("/lms-connections", authenticate, studentController.studentGetLMSConnections);
router.post("/lms-connections", authenticate, studentController.studentAddLMSConnection);
router.post("/lms-connections/:connectionId/sync", authenticate, studentController.studentLMSConnection);

module.exports = router;
