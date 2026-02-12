// src/controller/student.controller.js

// src/controller/student.controller.js

const studentService = require("../services/student.service");
const mongoose = require("mongoose"); // ✅ ADD THIS IMPORT

// ✅ FIXED: Properly get studentId from token middleware
const getStudentId = (req) => {
  // Check different possible locations where studentId might be stored
  if (req.student && req.student.studentId) {
    return req.student.studentId;
  }
  if (req.user && req.user.studentId) {
    return req.user.studentId;
  }
  if (req.student && req.student.id) {
    return req.student.id;
  }
  if (req.user && req.user.id) {
    return req.user.id;
  }
  return null;
};

// ====================== AUTH ======================

const studentRegister = async (req, res) => {
  try {
    const result = await studentService.studentRegister(req.body);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const studentLogin = async (req, res) => {
  try {
    const result = await studentService.studentLogin(req.body, req);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ====================== PROFILE ======================

const studentGetProfile = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    
    if (!studentId) {
      return res.status(401).json({ 
        success: false, 
        message: "Student ID not found in token" 
      });
    }

    const result = await studentService.studentGetProfile(studentId);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const studentProfileUpdate = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    
    if (!studentId) {
      return res.status(401).json({ 
        success: false, 
        message: "Student ID not found in token" 
      });
    }

    const result = await studentService.studentProfileUpdate(studentId, req.body);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ====================== COURSES ======================

const studentGetCourses = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    
    if (!studentId) {
      return res.status(401).json({ 
        success: false, 
        message: "Student ID not found in token" 
      });
    }

    const result = await studentService.studentGetCourses(studentId, req.query);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const studentGetById = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    
    if (!studentId) {
      return res.status(401).json({ 
        success: false, 
        message: "Student ID not found in token" 
      });
    }

    const result = await studentService.studentGetById(studentId, req.params.courseId);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const studentCourseProgressUpdate = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    
    if (!studentId) {
      return res.status(401).json({ 
        success: false, 
        message: "Student ID not found in token" 
      });
    }

    // ✅ Validate courseId parameter
    const { courseId } = req.params;
    if (!courseId || !mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID format"
      });
    }

    const result = await studentService.studentCourseProgressUpdate(
      studentId, 
      courseId, 
      req.body
    );
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};


// ====================== ASSIGNMENTS ======================

const studentGetAssignments = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    const result = await studentService.studentGetAssignments(studentId);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const studentSubmitAssignment = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    const result = await studentService.studentSubmitAssignment(
      studentId,
      req.params.assignmentId,
      req.body
    );
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ====================== NOTIFICATIONS ======================

const studentGetNotifications = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    const result = await studentService.studentGetNotifications(studentId);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const studentMarkNotificationRead = async (req, res) => {
  try {
    const result = await studentService.studentMarkNotificationRead(req.params.notificationId);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ====================== PAYMENTS ======================

const studentGetPayments = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    const result = await studentService.studentGetPayments(studentId);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const studentPurchaseCourse = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    const result = await studentService.studentPurchaseCourse(studentId, req.body);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ====================== LMS ======================

const studentGetLMSConnections = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    const result = await studentService.studentGetLMSConnections(studentId);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const studentAddLMSConnection = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    const result = await studentService.studentAddLMSConnection(studentId, req.body);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

const studentLMSConnection = async (req, res) => {
  try {
    const studentId = getStudentId(req);
    const result = await studentService.studentLMSConnection(studentId, req.params.connectionId);
    return res.status(result.status).json(result);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// Export all functions
module.exports = {
  studentRegister,
  studentLogin,
  studentGetProfile,
  studentProfileUpdate,
  studentGetCourses,
  studentGetById,
  studentCourseProgressUpdate,
  studentGetAssignments,
  studentSubmitAssignment,
  studentGetNotifications,
  studentMarkNotificationRead,
  studentGetPayments,
  studentPurchaseCourse,
  studentGetLMSConnections,
  studentAddLMSConnection,
  studentLMSConnection,
};
