const StudentEnrollmentService = require("../services/studentenrollment.service");

/**
 * Create new student enrollment
 */
const createStudentEnrollment = async (req, res) => {
  try {
    const result = await StudentEnrollmentService.createStudentEnrollment(req.body, req.files);

    res.status(200).send({
      success: true,
      message: result.message,
      applicationId: result.applicationId,
    });
  } catch (error) {
    console.error("Error creating student enrollment:", error);
    res.status(500).send({
      success: false,
      error: error.message,
    });
  }
};

/**
 * Get all student enrollments
 */
/**
 * Get all student enrollments (Admin → all, Student → only self)
 */
const getAllStudentEnrollments = async (req, res) => {
  try {
    const userId = req.user?.userId; // decoded from token
    const email = req.user?.email;

    // Fetch user details to know their role
    const User = require("../models/user.model");
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    let enrollments;

    if (user.roleName === "Admin") {
      // ✅ Admin gets all students
      enrollments = await StudentEnrollmentService.getAllStudentEnrollments();
    } else {
      // ✅ Student gets only their own
      enrollments = await StudentEnrollmentService.getStudentEnrollmentsByUserId(user._id);
    }

    res.status(200).send(enrollments);
  } catch (error) {
    console.error("Error fetching student enrollments:", error);
    res.status(500).send({ error: error.message });
  }
};


/**
 * Get student enrollment by ID
 */
const getStudentEnrollmentById = async (req, res) => {
  try {
    const enrollment = await StudentEnrollmentService.getStudentEnrollmentById(req.params.id);
    res.status(200).send(enrollment);
  } catch (error) {
    console.error("Error fetching student enrollment:", error);
    res.status(500).send({ error: error.message });
  }
};

/**
 * Get student enrollments by user ID
 */
const getStudentEnrollmentsByUserId = async (req, res) => {
  try {
    const enrollments = await StudentEnrollmentService.getStudentEnrollmentsByUserId(req.params.userId);
    res.status(200).send(enrollments);
  } catch (error) {
    console.error("Error fetching student enrollments by user ID:", error);
    res.status(500).send({ error: error.message });
  }
};

/**
 * Update student enrollment by ID
 */
const updateStudentEnrollment = async (req, res) => {
  try {
    const enrollment = await StudentEnrollmentService.updateStudentEnrollment(req.params.id, req.body);
    res.status(200).send({ message: "Student enrollment updated successfully", enrollment });
  } catch (error) {
    console.error("Error updating student enrollment:", error);
    res.status(500).send({ error: error.message });
  }
};

/**
 * Delete student enrollment by ID
 */
const deleteStudentEnrollment = async (req, res) => {
  try {
    const deleted = await StudentEnrollmentService.deleteStudentEnrollment(req.params.id);
    res.status(200).send({ message: "Student enrollment deleted successfully", deleted });
  } catch (error) {
    console.error("Error deleting student enrollment:", error);
    res.status(500).send({ error: error.message });
  }
};

module.exports = {
  createStudentEnrollment,
  getAllStudentEnrollments,
  getStudentEnrollmentById,
  getStudentEnrollmentsByUserId,
  updateStudentEnrollment,
  deleteStudentEnrollment,
};