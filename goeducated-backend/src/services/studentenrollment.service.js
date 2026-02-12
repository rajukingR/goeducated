const crypto = require("crypto");
const StudentEnrollment = require("../models/studentenrollment.model");
const Student = require("../models/student.model");
const Course = require("../models/course.model");
const StudentCourse = require("../models/studentCourse.model");
const User = require("../models/user.model.js");

const createStudentEnrollment = async (enrollmentData, files) => {
  try {
    const {
      fullName,
      dateOfBirth,
      gender,
      email,
      phone,
      alternatePhone,
      address,
      city,
      state,
      country,
      postalCode,
      emergencyContactName,
      emergencyContactRelation,
      emergencyContactPhone,
      studentCategory,
      currentEducationLevel,
      highSchoolName,
      highSchoolBoard,
      highSchoolYear,
      highSchoolPercentage,
      preUniversityName,
      preUniversityBoard,
      preUniversityYear,
      preUniversityPercentage,
      preUniversityStream,
      ugCollegeName,
      ugUniversity,
      ugDegree,
      ugSpecialization,
      ugYear,
      ugCGPA,
      pgCollegeName,
      pgUniversity,
      pgDegree,
      pgSpecialization,
      pgYear,
      pgCGPA,
      isWorking,
      companyName,
      designation,
      yearsOfExperience,
      currentSalary,
      industry,
      interestedCourse,
      preferredBatch,
      learningMode,
      courseLevel,
      feeAmount,
      courseId,
      courseDuration,
      howDidYouHear,
      previousOnlineCourses,
      goals,
      specialRequirements,
      termsAccepted,
      dataPrivacyAccepted,
      userId,
    } = enrollmentData;

    // Prevent duplicate enrollment
    const existingEnrollment = await StudentEnrollment.findOne({
      userId,
      interestedCourse,
    });

    if (existingEnrollment) {
      throw new Error(
        `You have already enrolled for the course "${interestedCourse}".`
      );
    }

    // Generate application ID
    const randomNum = Math.floor(1000000000 + Math.random() * 9000000000);
    const randomStr = crypto.randomBytes(3).toString("hex").toUpperCase();
    const applicationId = `GOE-${randomNum}-${randomStr}`;

    // File uploads
    const photo = files?.photo?.[0]?.filename || null;
    const idProof = files?.idProof?.[0]?.filename || null;
    const highSchoolCertificate = files?.highSchoolCertificate?.[0]?.filename || null;
    const preUniversityCertificate = files?.preUniversityCertificate?.[0]?.filename || null;
    const ugCertificate = files?.ugCertificate?.[0]?.filename || null;
    const pgCertificate = files?.pgCertificate?.[0]?.filename || null;
    const experienceLetter = files?.experienceLetter?.[0]?.filename || null;

    // ---------------------------------------------------
    // 1. CREATE ENROLLMENT
    // ---------------------------------------------------
    const enrollment = await StudentEnrollment.create({
      applicationId,
      fullName,
      dateOfBirth,
      gender,
      email,
      phone,
      alternatePhone,
      address,
      city,
      state,
      country,
      postalCode,
      emergencyContactName,
      emergencyContactRelation,
      emergencyContactPhone,
      studentCategory,
      currentEducationLevel,
      highSchoolName,
      highSchoolBoard,
      highSchoolYear,
      highSchoolPercentage,
      preUniversityName,
      preUniversityBoard,
      preUniversityYear,
      preUniversityPercentage,
      preUniversityStream,
      ugCollegeName,
      ugUniversity,
      ugDegree,
      ugSpecialization,
      ugYear,
      ugCGPA,
      pgCollegeName,
      pgUniversity,
      pgDegree,
      pgSpecialization,
      pgYear,
      pgCGPA,
      isWorking,
      companyName,
      designation,
      yearsOfExperience,
      currentSalary,
      industry,
      interestedCourse,
      preferredBatch,
      learningMode,
      courseLevel,
      feeAmount,
      courseId,
      courseDuration,
      howDidYouHear,
      previousOnlineCourses,
      goals,
      specialRequirements,
      termsAccepted,
      dataPrivacyAccepted,
      photo,
      idProof,
      highSchoolCertificate,
      preUniversityCertificate,
      ugCertificate,
      pgCertificate,
      experienceLetter,
      userId,
      status: "Pending",
    });

    // ---------------------------------------------------
    // 2. FIND STUDENT USING enrollmentId (CORRECT)
    // ---------------------------------------------------
    // NEW ✅ (always finds the student)
     const student = await User.findOne({ email: enrollment.email });


    const course = await Course.findById(courseId);

    // If student or course missing, stop
    if (!student || !course) {
      return {
        success: true,
        message: "Enrollment created, but course assignment skipped (student or course missing).",
        applicationId,
      };
    }

    // ---------------------------------------------------
    // 3. ADD COURSE TO purchasedCourses
    // ---------------------------------------------------
    const exists = student.purchasedCourses?.some(
      (c) => c.courseId.toString() === course._id.toString()
    );

    if (!exists) {
  if (!student.purchasedCourses) {
    student.purchasedCourses = [];
  }

  student.purchasedCourses.push({
    courseId: course._id,
    courseName: course.courseName,
    instructor: course.trainerName || "",
    purchaseDate: new Date(),
    status: "active",
  });

  await student.save();
}


    // ---------------------------------------------------
    // 4. CREATE studentCourse RECORD
    // ---------------------------------------------------
    await StudentCourse.create({
      studentId: student._id,
      courseId: course._id,

      courseDetails: {
        courseId: course._id.toString(),
        title: course.courseName || "",
        description: course.courseDescription || "",
        shortDescription: course.courseShortDescription || "",
        courseThumbnail: course.courseThumbnail || "",
        category: course.courseCategory || "",
        subCategories: course.subCategories || [],
        whatTheyLearn: course.whatTheyLearn || [],
        courseRequirement: course.courseRequirement || [],
        typeOfCourse: course.typeOfCourse || "",
        coursePrices: course.coursePrices || {},
        duration: course.courseDuration || "",
        courseYoutubeLink: course.courseYoutubeLink || "",
        courseSeats: course.courseSeats || "",
        courseSemesters: course.courseSemesters || "",
        courseCurriculum: course.courseCurriculum || "",
        trainerName: course.trainerName || "",
        courseStartDate: course.courseStartDate || null,
        courseEndDate: course.courseEndDate || null,
        certifications: course.certifications || "",
        language: course.courseLanguague || "",
        lastUpdated: course.LastUpdated || null,
        createdAt: course.createdAt || null,
        image: course.courseImage || "",
        video: course.courseVideo || "",
        lessons: course.lessons || "",
      },

      progress: 0,
      completedLessons: [],
      startedAt: new Date(),
    });

    // ---------------------------------------------------
    // DONE
    // ---------------------------------------------------
    return {
      success: true,
      message: "Enrollment successful! Course has been added to your dashboard.",
      applicationId,
    };

  } catch (error) {
    throw new Error(error.message);
  }
};


/**
 * Get all student enrollments
 */
const getAllStudentEnrollments = async () => {
  return await StudentEnrollment.find().sort({
    createdAt: -1
  });
};

/**
 * Get student enrollment by ID
 */
const getStudentEnrollmentById = async (id) => {
  const enrollment = await StudentEnrollment.findById(id);
  if (!enrollment) throw new Error("Student enrollment not found");
  return enrollment;
};

/**
 * Get student enrollments by user ID
 */
const getStudentEnrollmentsByUserId = async (userId) => {
  return await StudentEnrollment.find({
    userId
  }).sort({
    createdAt: -1
  });
};

/**
 * Update student enrollment by ID
 */
const updateStudentEnrollment = async (id, updateData) => {
  const enrollment = await StudentEnrollment.findByIdAndUpdate(
    id, {
      ...updateData,
      lastUpdated: Date.now(),
    }, {
      new: true,
      runValidators: true,
    }
  );
  if (!enrollment) throw new Error("Student enrollment not found");
  return enrollment;
};

/**
 * Delete student enrollment by ID
 */
const deleteStudentEnrollment = async (id) => {
  const deleted = await StudentEnrollment.findByIdAndDelete(id);
  if (!deleted) throw new Error("Student enrollment not found");
  return deleted;
};

module.exports = {
  createStudentEnrollment,
  getAllStudentEnrollments,
  getStudentEnrollmentById,
  getStudentEnrollmentsByUserId,
  updateStudentEnrollment,
  deleteStudentEnrollment,
};