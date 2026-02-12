const express = require("express");
const router = express.Router();
const enrollmentController = require("../controller/enrollment.controller");
const upload = require("../middleware/upload");

router.post(
  "/course-enrollment",
  upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "idProof", maxCount: 1 },
    { name: "educationalCertificates", maxCount: 1 },
  ]),
  enrollmentController.createEnrollment
);

router.get("/", enrollmentController.getAllEnrollments);

router.get("/:id", enrollmentController.getEnrollmentById);

router.delete("/:id", enrollmentController.deleteEnrollment);

module.exports = router;
