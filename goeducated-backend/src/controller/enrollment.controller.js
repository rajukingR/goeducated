const EnrollmentService = require("../services/enrollment.service");

/**
 * Create new enrollment
 */
const createEnrollment = async (req, res) => {
  try {
    const enrollment = await EnrollmentService.createEnrollment(req.body, req.files);
    res.status(200).send({ message: "Enrollment submitted successfully", enrollment });
  } catch (error) {
    console.error("Error creating enrollment:", error);
    res.status(500).send({ error: error.message });
  }
};

/**
 * Get all enrollments
 */
const getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await EnrollmentService.getAllEnrollments();
    res.status(200).send(enrollments);
  } catch (error) {
    console.error("Error fetching enrollments:", error);
    res.status(500).send({ error: error.message });
  }
};

/**
 * Get enrollment by ID
 */
const getEnrollmentById = async (req, res) => {
  try {
    const enrollment = await EnrollmentService.getEnrollmentById(req.params.id);
    res.status(200).send(enrollment);
  } catch (error) {
    console.error("Error fetching enrollment:", error);
    res.status(500).send({ error: error.message });
  }
};

/**
 * Delete enrollment by ID
 */
const deleteEnrollment = async (req, res) => {
  try {
    const deleted = await EnrollmentService.deleteEnrollment(req.params.id);
    res.status(200).send({ message: "Enrollment deleted successfully", deleted });
  } catch (error) {
    console.error("Error deleting enrollment:", error);
    res.status(500).send({ error: error.message });
  }
};

module.exports = {
  createEnrollment,
  getAllEnrollments,
  getEnrollmentById,
  deleteEnrollment,
};
