const express = require("express");
const router = express.Router();
const studentEnrollmentController = require("../controller/studentenrollment.controller");
const upload = require("../middleware/upload");
const { authenticate, authorize } = require("../middleware/auth.middleware");

// ✅ REMOVE global authentication middleware
// router.use(authenticate); ❌

// ✅ Public route (no authentication)
router.post(
  "/create",
  upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "idProof", maxCount: 1 },
    { name: "highSchoolCertificate", maxCount: 1 },
    { name: "preUniversityCertificate", maxCount: 1 },
    { name: "ugCertificate", maxCount: 1 },
    { name: "pgCertificate", maxCount: 1 },
    { name: "experienceLetter", maxCount: 1 },
  ]),
  studentEnrollmentController.createStudentEnrollment
);

// ✅ Protected routes (need authentication)
router.get("/", authenticate, studentEnrollmentController.getAllStudentEnrollments);
router.get("/:id", authenticate, studentEnrollmentController.getStudentEnrollmentById);
router.get("/user/:userId", authenticate, studentEnrollmentController.getStudentEnrollmentsByUserId);
router.put("/:id", authenticate, studentEnrollmentController.updateStudentEnrollment);
router.delete("/:id", authenticate, studentEnrollmentController.deleteStudentEnrollment);

module.exports = router;
