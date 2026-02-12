const Enrollment = require("../models/enrollment.model");
const createEnrollment = async (enrollmentData, files) => {
  try {
    const {
      fullName,
      dateOfBirth,
      gender,
      address,
      city,
      state,
      pincode,
      parentName,
      parentEmail,
      parentMobile,
      parentOccupation,
      previousEducation,
      institutionName,
      yearOfPassing,
      selectedCourse,
      preferredBatch,
      paymentPlan,
      feeAmount,
      userId, 
    } = enrollmentData;

    // ✅ Check if this user already enrolled for the same course
    const existingEnrollment = await Enrollment.findOne({
      userId,
      selectedCourse,
    });

    if (existingEnrollment) {
      throw new Error(
        `You have already enrolled for the course "${selectedCourse}".`
      );
    }

    // ✅ Handle uploaded file paths
    const photo = files?.photo?.[0]?.filename || null;
    const idProof = files?.idProof?.[0]?.filename || null;
    const educationalCertificates =
      files?.educationalCertificates?.[0]?.filename || null;

    // ✅ Create and save enrollment
    const enrollment = await Enrollment.create({
      fullName,
      dateOfBirth,
      gender,
      address,
      city,
      state,
      pincode,
      parentName,
      parentEmail,
      parentMobile,
      parentOccupation,
      previousEducation,
      institutionName,
      yearOfPassing,
      selectedCourse,
      preferredBatch,
      paymentPlan,
      feeAmount,
      photo,
      idProof,
      educationalCertificates,
      userId,
    });

    return enrollment;
  } catch (error) {
    throw new Error(error.message);
  }
};

/**
 * Get all enrollments
 */
const getAllEnrollments = async () => {
  return await Enrollment.find().sort({ createdAt: -1 });
};

/**
 * Get enrollment by ID
 */
const getEnrollmentById = async (id) => {
  const enrollment = await Enrollment.findById(id);
  if (!enrollment) throw new Error("Enrollment not found");
  return enrollment;
};

/**
 * Delete enrollment by ID
 */
const deleteEnrollment = async (id) => {
  const deleted = await Enrollment.findByIdAndDelete(id);
  if (!deleted) throw new Error("Enrollment not found");
  return deleted;
};

module.exports = {
  createEnrollment,
  getAllEnrollments,
  getEnrollmentById,
  deleteEnrollment,
};
