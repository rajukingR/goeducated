const express = require("express");
const router = express.Router();

const communicationController = require("../controller/communication.controller");
const { authenticate } = require("../middleware/auth.middleware");

// ✅ Public Routes (No Authentication Needed)
router.post("/contact", communicationController.sendContactEmail);
router.post("/course-enquiry", communicationController.courseEnquiry);
router.post("/newsletter-submission", communicationController.NewsletterSubmission);

// ✅ Protected Routes (Require Authentication)
router.get("/", authenticate, communicationController.getAllEnquiries);
router.get("/enquiry-details", communicationController.getAllEnquiries12);

module.exports = router;
