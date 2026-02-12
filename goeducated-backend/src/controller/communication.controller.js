const communicationService = require("../services/communication.service");
const Enquiry = require("../models/enquiry.model");
const User = require("../models/user.model");
const {
  authenticate,
  authorize
} = require("../middleware/auth.middleware");

const courseEnquiry = async (req, res) => {
  const {
    fullName,
    email,
    mobileNo,
    courseOfInterest,
    message
  } = req.body;

  try {
    const response = await communicationService.courseEnquiry(
      fullName,
      email,
      mobileNo,
      courseOfInterest,
      message
    );
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};




const getAllEnquiries = async (req, res) => {
  try {
    const email = req.user?.email;

    // Fetch user to know their role
    const user = await User.findOne({
      email
    });
    if (!user) return res.status(404).json({
      error: "User not found"
    });

    let enquiries;

    if (user.roleName === "Admin") {
      // ✅ Admin can see all
      enquiries = await Enquiry.find().sort({
        createdAt: -1
      });
    } else {
      // ✅ Students can see only their own enquiries
      enquiries = await Enquiry.find({
        email
      }).sort({
        createdAt: -1
      });
    }

    res.status(200).json(enquiries);
  } catch (error) {
    console.error("Error fetching enquiries:", error);
    res.status(500).json({
      message: error.message
    });
  }
};



const getAllEnquiries12 = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });

    res.status(200).json(enquiries);
  } catch (error) {
    console.error("Error fetching enquiries:", error);
    res.status(500).json({ message: error.message });
  }
};



const sendContactEmail = async (req, res) => {
  const {
    name,
    email,
    mobileNo,
    subject,
    message
  } = req.body;

  try {
    const response = await communicationService.sendContactEmail(
      name,
      email,
      mobileNo,
      subject,
      message
    );
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};




const NewsletterSubmission = async (req, res) => {
  try {
    const response = await communicationService.NewsletterSubmission(req.body);
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  courseEnquiry,
  getAllEnquiries,
  getAllEnquiries12,
  sendContactEmail,
  NewsletterSubmission,
};