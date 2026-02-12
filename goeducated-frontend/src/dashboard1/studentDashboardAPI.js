// studentDashboardAPI.js - Complete Backend API for Student Dashboard
const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();

// ============================================
// MONGOOSE SCHEMAS
// ============================================

// Student Schema (Extended from Enrollment)
const studentSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true,
    unique: true,
    default: () => `STU-${Date.now()}`
  },
  enrollmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Enrollment'
  },
  
  // Authentication
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  mfaEnabled: { type: Boolean, default: false },
  mfaSecret: String,
  
  // Personal Information (from enrollment)
  personalInfo: {
    fullName: String,
    dateOfBirth: Date,
    gender: String,
    phone: String,
    alternatePhone: String,
    photo: String,
  },
  
  address: {
    street: String,
    city: String,
    state: String,
    country: String,
    postalCode: String,
  },
  
  education: {
    studentCategory: String,
    currentEducationLevel: String,
  },
  
  // Academic Information
  academicInfo: {
    gpa: { type: Number, default: 0 },
    creditsCompleted: { type: Number, default: 0 },
    completionRate: { type: Number, default: 0 },
    studyHours: { type: Number, default: 0 },
    attendance: { type: Number, default: 100 },
  },
  
  // Purchased Courses
  purchasedCourses: [{
    courseId: mongoose.Schema.Types.ObjectId,
    courseName: String,
    instructor: String,
    purchaseDate: Date,
    price: Number,
    status: { type: String, enum: ['active', 'completed', 'expired'], default: 'active' },
    expiryDate: Date,
    accessLevel: String,
  }],
  
  // Skills and Achievements
  skills: [{
    name: String,
    level: Number,
    category: String,
    lastUpdated: Date,
  }],
  
  achievements: [{
    id: String,
    name: String,
    description: String,
    dateEarned: Date,
    icon: String,
  }],
  
  // Preferences
  preferences: {
    language: { type: String, default: 'en' },
    timezone: { type: String, default: 'UTC' },
    notifications: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false },
      push: { type: Boolean, default: true },
    },
    theme: { type: String, default: 'light' },
  },
  
  // Status
  accountStatus: { type: String, enum: ['active', 'suspended', 'inactive'], default: 'active' },
  lastLogin: Date,
  loginHistory: [{
    date: Date,
    ip: String,
    device: String,
  }],
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Course Schema
const courseSchema = new mongoose.Schema({
  courseId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: String,
  instructor: String,
  instructorEmail: String,
  thumbnail: String,
  category: String,
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'Professional'] },
  duration: String,
  price: Number,
  currency: { type: String, default: 'USD' },
  
  // Content
  modules: [{
    moduleId: String,
    title: String,
    description: String,
    order: Number,
    lessons: [{
      lessonId: String,
      title: String,
      type: { type: String, enum: ['video', 'reading', 'quiz', 'assignment'] },
      duration: String,
      content: String,
      videoUrl: String,
      resources: [String],
    }]
  }],
  
  // Requirements
  prerequisites: [String],
  learningOutcomes: [String],
  
  // Metadata
  tags: [String],
  language: String,
  lastUpdated: Date,
  publishedDate: Date,
  enrollmentCount: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  reviews: [{
    studentId: mongoose.Schema.Types.ObjectId,
    rating: Number,
    comment: String,
    date: Date,
  }],
  
  status: { type: String, enum: ['draft', 'published', 'archived'], default: 'published' },
});

// Student Course Progress Schema
const studentCourseProgressSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  
  enrollmentDate: { type: Date, default: Date.now },
  lastAccessDate: Date,
  completionDate: Date,
  
  progress: { type: Number, default: 0 },
  status: { type: String, enum: ['not_started', 'in_progress', 'completed'], default: 'not_started' },
  
  // Module Progress
  moduleProgress: [{
    moduleId: String,
    completed: Boolean,
    completionDate: Date,
    lessonProgress: [{
      lessonId: String,
      completed: Boolean,
      completionDate: Date,
      timeSpent: Number,
    }]
  }],
  
  // Performance
  totalTimeSpent: { type: Number, default: 0 },
  quizScores: [{
    quizId: String,
    score: Number,
    maxScore: Number,
    attemptDate: Date,
  }],
  assignmentScores: [{
    assignmentId: String,
    score: Number,
    maxScore: Number,
    submissionDate: Date,
    feedback: String,
  }],
  
  finalGrade: Number,
  certificateIssued: { type: Boolean, default: false },
  certificateId: String,
});

// Assignment Schema
const assignmentSchema = new mongoose.Schema({
  assignmentId: { type: String, required: true, unique: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  courseName: String,
  moduleId: String,
  
  title: { type: String, required: true },
  description: String,
  instructions: String,
  
  dueDate: { type: Date, required: true },
  maxScore: { type: Number, default: 100 },
  weight: { type: Number, default: 1 },
  
  attachments: [String],
  submissionType: { type: String, enum: ['file', 'text', 'url', 'quiz'] },
  
  // Submissions
  submissions: [{
    studentId: mongoose.Schema.Types.ObjectId,
    submissionDate: Date,
    content: String,
    files: [String],
    score: Number,
    feedback: String,
    gradedBy: String,
    gradedDate: Date,
    status: { type: String, enum: ['submitted', 'graded', 'returned'] },
  }],
  
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: { type: String, enum: ['active', 'closed', 'archived'], default: 'active' },
  createdAt: { type: Date, default: Date.now },
});

// Notification Schema
const notificationSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  type: { type: String, enum: ['grade', 'assignment', 'announcement', 'message', 'payment', 'achievement'] },
  title: { type: String, required: true },
  message: String,
  link: String,
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

// Payment Schema
const paymentSchema = new mongoose.Schema({
  paymentId: { type: String, required: true, unique: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  
  type: { type: String, enum: ['course_purchase', 'tuition', 'fee', 'subscription'] },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  
  courseId: mongoose.Schema.Types.ObjectId,
  courseName: String,
  
  paymentMethod: String,
  transactionId: String,
  
  status: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending' },
  
  paymentDate: Date,
  createdAt: { type: Date, default: Date.now },
  
  invoiceUrl: String,
  receiptUrl: String,
});

// LMS Connection Schema
const lmsConnectionSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  
  lmsName: { type: String, required: true },
  lmsType: { type: String, enum: ['canvas', 'moodle', 'blackboard', 'google_classroom', 'schoology', 'custom'] },
  university: String,
  
  apiEndpoint: String,
  apiKey: String,
  apiSecret: String,
  accessToken: String,
  refreshToken: String,
  
  status: { type: String, enum: ['connected', 'disconnected', 'error'], default: 'connected' },
  lastSync: Date,
  
  syncedCourses: [{
    lmsCourseId: String,
    courseName: String,
    instructor: String,
    lastSync: Date,
    syncStatus: String,
  }],
  
  syncSettings: {
    autoSync: { type: Boolean, default: true },
    syncFrequency: { type: String, default: 'daily' },
    syncGrades: { type: Boolean, default: true },
    syncAssignments: { type: Boolean, default: true },
    syncContent: { type: Boolean, default: false },
  },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// Message Schema
const messageSchema = new mongoose.Schema({
  conversationId: String,
  senderId: { type: mongoose.Schema.Types.ObjectId, required: true },
  senderName: String,
  senderType: { type: String, enum: ['student', 'instructor', 'admin'] },
  
  recipientId: { type: mongoose.Schema.Types.ObjectId, required: true },
  recipientName: String,
  recipientType: { type: String, enum: ['student', 'instructor', 'admin'] },
  
  subject: String,
  content: { type: String, required: true },
  attachments: [String],
  
  read: { type: Boolean, default: false },
  readAt: Date,
  
  parentMessageId: mongoose.Schema.Types.ObjectId,
  
  createdAt: { type: Date, default: Date.now },
});

// Create Models
const Student = mongoose.model('Student', studentSchema);
const Course = mongoose.model('Course', courseSchema);
const StudentCourseProgress = mongoose.model('StudentCourseProgress', studentCourseProgressSchema);
const Assignment = mongoose.model('Assignment', assignmentSchema);
const Notification = mongoose.model('Notification', notificationSchema);
const Payment = mongoose.model('Payment', paymentSchema);
const LMSConnection = mongoose.model('LMSConnection', lmsConnectionSchema);
const Message = mongoose.model('Message', messageSchema);

// ============================================
// MIDDLEWARE
// ============================================

// JWT Authentication Middleware
const authenticateStudent = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const student = await Student.findById(decoded.studentId);
    
    if (!student || student.accountStatus !== 'active') {
      return res.status(401).json({ success: false, message: 'Invalid authentication' });
    }
    
    req.student = student;
    req.studentId = student._id;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// Student Registration (from enrollment)
router.post('/auth/register', async (req, res) => {
  try {
    const { enrollmentId, email, password } = req.body;
    
    // Check if student already exists
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }
    
    // Get enrollment data
    const enrollment = await mongoose.model('Enrollment').findById(enrollmentId);
    if (!enrollment) {
      return res.status(404).json({ success: false, message: 'Enrollment not found' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create student account
    const student = new Student({
      enrollmentId: enrollmentId,
      email: email,
      password: hashedPassword,
      personalInfo: enrollment.personalInfo,
      address: enrollment.address,
      education: enrollment.education,
    });
    
    await student.save();
    
    // Generate JWT token
    const token = jwt.sign(
      { studentId: student._id, email: student.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.status(201).json({
      success: true,
      message: 'Student account created successfully',
      data: {
        studentId: student.studentId,
        token: token
      }
    });
    
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Student Login
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    
    const isPasswordValid = await bcrypt.compare(password, student.password);
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    
    // Update last login
    student.lastLogin = new Date();
    student.loginHistory.push({
      date: new Date(),
      ip: req.ip,
      device: req.headers['user-agent']
    });
    await student.save();
    
    // Generate JWT token
    const token = jwt.sign(
      { studentId: student._id, email: student.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.json({
      success: true,
      message: 'Login successful',
      data: {
        studentId: student.studentId,
        token: token,
        student: {
          name: student.personalInfo.fullName,
          email: student.email,
          photo: student.personalInfo.photo
        }
      }
    });
    
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// STUDENT PROFILE ROUTES
// ============================================

// Get Student Profile
router.get('/student/profile', authenticateStudent, async (req, res) => {
  try {
    const student = await Student.findById(req.studentId)
      .select('-password -mfaSecret');
    
    res.json({
      success: true,
      data: student
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update Student Profile
router.patch('/student/profile', authenticateStudent, async (req, res) => {
  try {
    const updates = req.body;
    const allowedUpdates = ['personalInfo', 'address', 'preferences'];
    
    const student = await Student.findById(req.studentId);
    
    Object.keys(updates).forEach(key => {
      if (allowedUpdates.includes(key)) {
        student[key] = { ...student[key], ...updates[key] };
      }
    });
    
    student.updatedAt = new Date();
    await student.save();
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: student
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// COURSES ROUTES
// ============================================

// Get Student's Purchased Courses
router.get('/student/courses', authenticateStudent, async (req, res) => {
  try {
    const { status } = req.query;
    
    const student = await Student.findById(req.studentId);
    let courses = student.purchasedCourses;
    
    if (status) {
      courses = courses.filter(c => c.status === status);
    }
    
    // Get detailed course information
    const courseDetails = await Promise.all(
      courses.map(async (pc) => {
        const course = await Course.findById(pc.courseId);
        const progress = await StudentCourseProgress.findOne({
          studentId: req.studentId,
          courseId: pc.courseId
        });
        
        return {
          _id: pc.courseId,
          title: pc.courseName,
          instructor: pc.instructor,
          thumbnail: course?.thumbnail,
          status: pc.status,
          purchaseDate: pc.purchaseDate,
          progress: progress?.progress || 0,
          grade: progress?.finalGrade,
          duration: course?.duration,
          lastAccessed: progress?.lastAccessDate,
          assignments: {
            total: progress?.assignmentScores?.length || 0,
            completed: progress?.assignmentScores?.filter(a => a.score !== null).length || 0
          },
          attendance: 95,
          quizAverage: progress?.quizScores?.length > 0 
            ? (progress.quizScores.reduce((sum, q) => sum + (q.score / q.maxScore * 100), 0) / progress.quizScores.length).toFixed(1)
            : 0
        };
      })
    );
    
    res.json({
      success: true,
      data: courseDetails
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get Single Course Details
router.get('/student/courses/:courseId', authenticateStudent, async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    const progress = await StudentCourseProgress.findOne({
      studentId: req.studentId,
      courseId: req.params.courseId
    });
    
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    
    res.json({
      success: true,
      data: {
        course,
        progress
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update Course Progress
router.post('/student/courses/:courseId/progress', authenticateStudent, async (req, res) => {
  try {
    const { moduleId, lessonId, timeSpent } = req.body;
    
    let progress = await StudentCourseProgress.findOne({
      studentId: req.studentId,
      courseId: req.params.courseId
    });
    
    if (!progress) {
      progress = new StudentCourseProgress({
        studentId: req.studentId,
        courseId: req.params.courseId,
        status: 'in_progress'
      });
    }
    
    // Update lesson progress
    const moduleProgress = progress.moduleProgress.find(m => m.moduleId === moduleId);
    if (moduleProgress) {
      const lessonProgress = moduleProgress.lessonProgress.find(l => l.lessonId === lessonId);
      if (lessonProgress) {
        lessonProgress.completed = true;
        lessonProgress.completionDate = new Date();
        lessonProgress.timeSpent += timeSpent || 0;
      } else {
        moduleProgress.lessonProgress.push({
          lessonId,
          completed: true,
          completionDate: new Date(),
          timeSpent: timeSpent || 0
        });
      }
    } else {
      progress.moduleProgress.push({
        moduleId,
        completed: false,
        lessonProgress: [{
          lessonId,
          completed: true,
          completionDate: new Date(),
          timeSpent: timeSpent || 0
        }]
      });
    }
    
    progress.lastAccessDate = new Date();
    progress.totalTimeSpent += timeSpent || 0;
    
    // Calculate overall progress
    const course = await Course.findById(req.params.courseId);
    const totalLessons = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
    const completedLessons = progress.moduleProgress.reduce((sum, m) => 
      sum + m.lessonProgress.filter(l => l.completed).length, 0
    );
    progress.progress = Math.round((completedLessons / totalLessons) * 100);
    
    await progress.save();
    
    res.json({
      success: true,
      message: 'Progress updated',
      data: progress
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// ASSIGNMENTS ROUTES
// ============================================

// Get Student's Assignments
router.get('/student/assignments', authenticateStudent, async (req, res) => {
  try {
    const student = await Student.findById(req.studentId);
    const courseIds = student.purchasedCourses.map(c => c.courseId);
    
    const assignments = await Assignment.find({
      courseId: { $in: courseIds }
    }).sort({ dueDate: 1 });
    
    const assignmentsWithStatus = assignments.map(assignment => {
      const submission = assignment.submissions.find(s => 
        s.studentId.toString() === req.studentId.toString()
      );
      
      const dueDate = new Date(assignment.dueDate);
      const now = new Date();
      const timeDiff = dueDate - now;
      const daysRemaining = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
      
      return {
        _id: assignment._id,
        assignmentId: assignment.assignmentId,
        title: assignment.title,
        courseName: assignment.courseName,
        dueDate: assignment.dueDate,
        maxScore: assignment.maxScore,
        priority: assignment.priority,
        status: submission ? submission.status : 'pending',
        score: submission?.score,
        feedback: submission?.feedback,
        submissionDate: submission?.submissionDate,
        timeRemaining: daysRemaining > 0 ? `${daysRemaining} days` : 'Overdue',
        description: assignment.description
      };
    });
    
    res.json({
      success: true,
      data: assignmentsWithStatus
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Submit Assignment
router.post('/student/assignments/:assignmentId/submit', authenticateStudent, async (req, res) => {
  try {
    const { content, files } = req.body;
    
    const assignment = await Assignment.findOne({ assignmentId: req.params.assignmentId });
    if (!assignment) {
      return res.status(404).json({ success: false, message: 'Assignment not found' });
    }
    
    // Check if already submitted
    const existingSubmission = assignment.submissions.find(s => 
      s.studentId.toString() === req.studentId.toString()
    );
    
    if (existingSubmission) {
      return res.status(400).json({ success: false, message: 'Assignment already submitted' });
    }
    
    assignment.submissions.push({
      studentId: req.studentId,
      submissionDate: new Date(),
      content,
      files: files || [],
      status: 'submitted'
    });
    
    await assignment.save();
    
    // Create notification
    await Notification.create({
      studentId: req.studentId,
      type: 'assignment',
      title: 'Assignment Submitted',
      message: `Your submission for "${assignment.title}" has been received`,
      link: `/assignments/${assignment.assignmentId}`
    });
    
    res.json({
      success: true,
      message: 'Assignment submitted successfully'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// NOTIFICATIONS ROUTES
// ============================================

// Get Student Notifications
router.get('/student/notifications', authenticateStudent, async (req, res) => {
  try {
    const notifications = await Notification.find({ studentId: req.studentId })
      .sort({ createdAt: -1 })
      .limit(50);
    
    const notificationsWithTime = notifications.map(n => ({
      ...n.toObject(),
      timeAgo: getTimeAgo(n.createdAt)
    }));
    
    res.json({
      success: true,
      data: notificationsWithTime
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Mark Notification as Read
router.patch('/student/notifications/:notificationId/read', authenticateStudent, async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.notificationId, { read: true });
    
    res.json({
      success: true,
      message: 'Notification marked as read'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// PAYMENTS ROUTES
// ============================================

// Get Student Payments
router.get('/student/payments', authenticateStudent, async (req, res) => {
  try {
    const payments = await Payment.find({ studentId: req.studentId })
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      data: payments
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Process Course Purchase
router.post('/student/purchase-course', authenticateStudent, async (req, res) => {
  try {
    const { courseId, paymentMethod, transactionId } = req.body;
    
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    
    const student = await Student.findById(req.studentId);
    
    // Create payment record
    const payment = new Payment({
      paymentId: `PAY-${Date.now()}`,
      studentId: req.studentId,
      type: 'course_purchase',
      amount: course.price,
      courseId: courseId,
      courseName: course.title,
      paymentMethod,
      transactionId,
      status: 'completed',
      paymentDate: new Date()
    });
    
    await payment.save();
    
    // Add course to student's purchased courses
    student.purchasedCourses.push({
      courseId: courseId,
      courseName: course.title,
      instructor: course.instructor,
      purchaseDate: new Date(),
      price: course.price,
      status: 'active',
      expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // 1 year
    });
    
    await student.save();
    
    // Create course progress entry
    await StudentCourseProgress.create({
      studentId: req.studentId,
      courseId: courseId,
      status: 'not_started'
    });
    
    res.json({
      success: true,
      message: 'Course purchased successfully',
      data: { payment, courseId }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// LMS INTEGRATION ROUTES
// ============================================

// Get LMS Connections
router.get('/student/lms-connections', authenticateStudent, async (req, res) => {
  try {
    const connections = await LMSConnection.find({ studentId: req.studentId });
    
    const connectionsWithDetails = connections.map(conn => ({
      ...conn.toObject(),
      courseName: conn.syncedCourses[0]?.courseName,
      university: conn.university,
      lmsName: conn.lmsName,
      lastSync: getTimeAgo(conn.lastSync)
    }));
    
    res.json({
      success: true,
      data: connectionsWithDetails
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Connect to LMS
router.post('/student/lms-connections', authenticateStudent, async (req, res) => {
  try {
    const { lmsName, lmsType, university, apiEndpoint, apiKey, apiSecret } = req.body;
    
    const connection = new LMSConnection({
      studentId: req.studentId,
      lmsName,
      lmsType,
      university,
      apiEndpoint,
      apiKey,
      apiSecret,
      status: 'connected',
      lastSync: new Date()
    });
    
    await connection.save();
    
    res.json({
      success: true,
      message: 'LMS connected successfully',
      data: connection
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Sync LMS Data
router.post('/student/lms-connections/:connectionId/sync', authenticateStudent, async (req, res) => {
  try {
    const connection = await LMSConnection.findById(req.params.connectionId);
    
    if (!connection) {
      return res.status(404).json({ success: false, message: 'Connection not found' });
    }
    
    // Call LMS API based on type
    let syncedData = {};
    
    switch (connection.lmsType) {
      case 'canvas':
        syncedData = await syncCanvasLMS(connection);
        break;
      case 'moodle':
        syncedData = await syncMoodleLMS(connection);
        break;
      case 'blackboard':
        syncedData = await syncBlackboardLMS(connection);
        break;
      default:
        throw new Error('Unsupported LMS type');
    }
    
    connection.lastSync = new Date();
    connection.syncedCourses = syncedData.courses;
    await connection.save();
    
    res.json({
      success: true,
      message: 'LMS data synced successfully',
      data: syncedData
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ============================================
// HELPER FUNCTIONS
// ============================================

function getTimeAgo(date) {
  const seconds = Math.floor((new Date() - date) / 1000);
  
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " minutes ago";
  
  return Math.floor(seconds) + " seconds ago";
}

// LMS Sync Functions (implement based on LMS APIs)
async function syncCanvasLMS(connection) {
  // Implement Canvas API integration
  // This is a placeholder - implement actual API calls
  return {
    courses: [
      { lmsCourseId: 'canvas-101', courseName: 'Introduction to Programming', instructor: 'Dr. Smith', lastSync: new Date() }
    ]
  };
}

async function syncMoodleLMS(connection) {
  // Implement Moodle API integration
  return {
    courses: []
  };
}

async function syncBlackboardLMS(connection) {
  // Implement Blackboard API integration
  return {
    courses: []
  };
}

module.exports = router;
