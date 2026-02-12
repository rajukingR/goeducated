const dotenv = require("dotenv");
const nodemailer = require("nodemailer");
const NewsletterModel = require("../models/newsletter.model.js");
const Contact = require("../models/contact.model");
const Enquiry = require("../models/enquiry.model");

dotenv.config();

// Create a reusable Gmail transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // Gmail service
  auth: {
    user: process.env.EMAIL_USER, // Gmail email
    pass: process.env.EMAIL_PASS, // Gmail App Password
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.error("SMTP Configuration Error:", error.message);
  } else {
    console.log("Email server is ready to send emails");
  }
});

// -------------------- Course Enquiry --------------------
const courseEnquiry = async (fullName, email, mobileNo, courseOfInterest, message) => {
  try {
    // Save to MongoDB
    await Enquiry.create({
      fullName,
      email,
      mobileNo,
      courseOfInterest,
      message
    });

    // Send email notification to admin
    const mailOptions = {
      from: `"Go Educated" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_MAIL,
      subject: `New Course Enquiry`,
      text: `Name: ${fullName}\nEmail: ${email}\nPhone No: ${mobileNo}\nCourse of Interest: ${courseOfInterest}\nMessage: ${message}`,
    };

    await transporter.sendMail(mailOptions);
    return {
      success: true,
      message: "Enquiry submitted and email sent successfully!"
    };
  } catch (error) {
    console.error("Enquiry form error:", error.message);
    return {
      success: false,
      message: error.message || "Something went wrong!"
    };
  }
};


// -------------------- Get Enquiry Data --------------------

/**
 * Get all enquiries (sorted by newest first)
 */
const getAllEnquiries = async () => {
  try {
    return await Enquiry.find().sort({
      createdAt: -1
    });
  } catch (error) {
    throw new Error("Error fetching all enquiries: " + error.message);
  }
};


const getAllEnquiries12 = async () => {
  try {
    return await Enquiry.find().sort({
      createdAt: -1
    });
  } catch (error) {
    throw new Error("Error fetching all enquiries: " + error.message);
  }
};

/**
 * Get enquiry by ID
 */
const getEnquiryById = async (id) => {
  try {
    const enquiry = await Enquiry.findById(id);
    if (!enquiry) throw new Error("Enquiry not found");
    return enquiry;
  } catch (error) {
    throw new Error("Error fetching enquiry by ID: " + error.message);
  }
};

/**
 * Get enquiries by user email
 */
const getEnquiriesByEmail = async (email) => {
  try {
    return await Enquiry.find({
      email
    }).sort({
      createdAt: -1
    });
  } catch (error) {
    throw new Error("Error fetching enquiries by email: " + error.message);
  }
};



// -------------------- Contact Form --------------------
const sendContactEmail = async (name, email, mobileNo, subject, message) => {
  try {
    // Save to MongoDB
    await Contact.create({
      name,
      email,
      mobileNo,
      subject,
      message
    });

    // Send email notification to admin
    const mailOptions = {
      from: `"Go Educated" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_MAIL,
      subject: `New Contact Form Submission: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone No: ${mobileNo}\nMessage: ${message}`,
    };

    await transporter.sendMail(mailOptions);
    return {
      success: true,
      message: "Contact submitted and email sent successfully!"
    };
  } catch (error) {
    console.error("Contact form error:", error.message);
    return {
      success: false,
      message: error.message || "Something went wrong!"
    };
  }
};

// -------------------- Newsletter Submission --------------------
const NewsletterSubmission = async (data) => {
  try {
    const {
      email
    } = data;
    const isEmailExist = await NewsletterModel.findOne({
      email
    });

    if (isEmailExist) {
      throw new Error("This email is already subscribed!");
    }

    await NewsletterModel.create({
      email
    });
    return {
      success: true,
      message: "Subscribed successfully!"
    };
  } catch (error) {
    return {
      success: false,
      message: error.message || "Submission failed!"
    };
  }
};

module.exports = {
  courseEnquiry,
  getAllEnquiries,
  getAllEnquiries12,
  getEnquiryById,
  getEnquiriesByEmail,
  sendContactEmail,
  NewsletterSubmission
};