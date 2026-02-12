import React, { useState, useEffect } from 'react';
import {
  Home, User, BookOpen, Calendar, BarChart3, MessageSquare,
  Bell, CreditCard, FileText, Award, Settings, LogOut,
  ChevronRight, Clock, CheckCircle, AlertCircle, Download,
  TrendingUp, Target, Star, Menu, X, Search, Filter,
  Video, File, Headphones, ExternalLink, Plus, Eye
} from 'lucide-react';
import './style.css';

const StudentDashboard = () => {
  // State Management
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [studentData, setStudentData] = useState(null);
  const [courses, setCourses] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [lmsConnections, setLmsConnections] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dummy Data for APIs
  const dummyStudentData = {
    success: true,
    data: {
      personalInfo: {
        fullName: "John Doe",
        email: "john.doe@student.edu",
        phone: "+1 (555) 123-4567",
        dateOfBirth: "2000-05-15",
        gender: "Male"
      },
      studentId: "STU2024001",
      address: {
        city: "New York",
        state: "NY"
      },
      education: {
        studentCategory: "Undergraduate"
      },
      enrollmentDate: "2024-01-15",
      academicInfo: {
        gpa: "3.75",
        creditsCompleted: 45,
        completionRate: 75,
        studyHours: 120
      },
      skills: [
        { name: "JavaScript", level: 85 },
        { name: "React", level: 78 },
        { name: "Node.js", level: 70 },
        { name: "Database", level: 65 }
      ],
      achievements: [
        { id: 1, name: "Top Performer" },
        { id: 2, name: "Perfect Attendance" },
        { id: 3, name: "Project Excellence" }
      ]
    }
  };

  const dummyCourses = {
    success: true,
    data: [
      {
        _id: "1",
        title: "Web Development Fundamentals",
        instructor: "Dr. Sarah Johnson",
        status: "active",
        progress: 75,
        duration: "12 weeks",
        thumbnail: "/course1.jpg",
        grade: "A-",
        assignments: { completed: 8, total: 10 },
        attendance: 95,
        quizAverage: 88
      },
      {
        _id: "2",
        title: "Data Structures & Algorithms",
        instructor: "Prof. Mike Chen",
        status: "active",
        progress: 60,
        duration: "14 weeks",
        thumbnail: "/course2.jpg",
        grade: "B+",
        assignments: { completed: 6, total: 12 },
        attendance: 92,
        quizAverage: 85
      },
      {
        _id: "3",
        title: "Database Management",
        instructor: "Dr. Emily Brown",
        status: "completed",
        progress: 100,
        duration: "10 weeks",
        thumbnail: "/course3.jpg",
        grade: "A",
        assignments: { completed: 10, total: 10 },
        attendance: 98,
        quizAverage: 92
      },
      {
        _id: "4",
        title: "Mobile App Development",
        instructor: "Prof. David Wilson",
        status: "active",
        progress: 30,
        duration: "16 weeks",
        thumbnail: "/course4.jpg",
        grade: "In Progress",
        assignments: { completed: 3, total: 15 },
        attendance: 90,
        quizAverage: 82
      },
      {
        _id: "5",
        title: "Cloud Computing",
        instructor: "Dr. Lisa Zhang",
        status: "active",
        progress: 45,
        duration: "13 weeks",
        thumbnail: "/course5.jpg",
        grade: "B",
        assignments: { completed: 5, total: 11 },
        attendance: 94,
        quizAverage: 87
      }
    ]
  };

  const dummyNotifications = {
    success: true,
    data: [
      {
        _id: "1",
        title: "New Assignment Posted",
        message: "Web Development Project 3 has been assigned",
        type: "assignment",
        timeAgo: "2 hours ago",
        read: false
      },
      {
        _id: "2",
        title: "Grade Updated",
        message: "Your Database quiz grade is now available",
        type: "grade",
        timeAgo: "1 day ago",
        read: false
      },
      {
        _id: "3",
        title: "Course Material Updated",
        message: "New resources added to Mobile Development course",
        type: "course",
        timeAgo: "2 days ago",
        read: true
      },
      {
        _id: "4",
        title: "Payment Reminder",
        message: "Tuition fee due date approaching",
        type: "payment",
        timeAgo: "3 days ago",
        read: true
      },
      {
        _id: "5",
        title: "Live Session Scheduled",
        message: "Join the Q&A session tomorrow at 2 PM",
        type: "session",
        timeAgo: "4 days ago",
        read: true
      },
      {
        _id: "6",
        title: "Achievement Unlocked",
        message: "You've completed 10 assignments this month!",
        type: "achievement",
        timeAgo: "1 week ago",
        read: true
      }
    ]
  };

  const dummyAssignments = {
    success: true,
    data: [
      {
        _id: "1",
        title: "React Portfolio Project",
        courseName: "Web Development Fundamentals",
        dueDate: "2024-12-20",
        priority: "high",
        timeRemaining: "3 days left"
      },
      {
        _id: "2",
        title: "Algorithm Analysis Report",
        courseName: "Data Structures & Algorithms",
        dueDate: "2024-12-22",
        priority: "medium",
        timeRemaining: "5 days left"
      },
      {
        _id: "3",
        title: "Database Design Document",
        courseName: "Database Management",
        dueDate: "2024-12-18",
        priority: "high",
        timeRemaining: "1 day left"
      },
      {
        _id: "4",
        title: "Mobile App Prototype",
        courseName: "Mobile App Development",
        dueDate: "2024-12-25",
        priority: "medium",
        timeRemaining: "8 days left"
      },
      {
        _id: "5",
        title: "Cloud Deployment Guide",
        courseName: "Cloud Computing",
        dueDate: "2024-12-28",
        priority: "low",
        timeRemaining: "11 days left"
      }
    ]
  };

  const dummyLMSConnections = {
    success: true,
    data: [
      {
        _id: "1",
        courseName: "Web Development Fundamentals",
        lmsName: "Canvas LMS",
        university: "University A",
        lastSync: "2 hours ago"
      },
      {
        _id: "2",
        courseName: "Data Structures & Algorithms",
        lmsName: "Moodle",
        university: "University B",
        lastSync: "5 hours ago"
      },
      {
        _id: "3",
        courseName: "Database Management",
        lmsName: "Canvas LMS",
        university: "University A",
        lastSync: "1 day ago"
      }
    ]
  };

  // Fetch student data on component mount
  useEffect(() => {
    fetchStudentData();
    fetchCourses();
    fetchNotifications();
    fetchAssignments();
    fetchLMSConnections();
  }, []);

  // API Calls with Dummy Data
  const fetchStudentData = async () => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStudentData(dummyStudentData.data);
    } catch (error) {
      console.error('Error fetching student data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCourses = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setCourses(dummyCourses.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    }
  };

  const fetchNotifications = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      setNotifications(dummyNotifications.data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const fetchAssignments = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 700));
      setAssignments(dummyAssignments.data);
    } catch (error) {
      console.error('Error fetching assignments:', error);
    }
  };

  const fetchLMSConnections = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setLmsConnections(dummyLMSConnections.data);
    } catch (error) {
      console.error('Error fetching LMS connections:', error);
    }
  };

  // Sidebar Component
  const Sidebar = () => (
    <div className={`sidebar ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <div className="sidebar-header">
        {isSidebarOpen && <h2 className="sidebar-title">GoEducated</h2>}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="sidebar-toggle"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {[
          { id: 'dashboard', icon: Home, label: 'Dashboard' },
          { id: 'profile', icon: User, label: 'Profile' },
          { id: 'courses', icon: BookOpen, label: 'My Courses' },
          { id: 'progress', icon: BarChart3, label: 'Progress' },
          { id: 'assignments', icon: FileText, label: 'Assignments' },
          { id: 'schedule', icon: Calendar, label: 'Schedule' },
          { id: 'grades', icon: Award, label: 'Grades' },
          { id: 'resources', icon: File, label: 'Resources' },
          { id: 'messages', icon: MessageSquare, label: 'Messages' },
          { id: 'payments', icon: CreditCard, label: 'Payments' },
          { id: 'lms', icon: ExternalLink, label: 'LMS Access' },
          { id: 'settings', icon: Settings, label: 'Settings' },
        ].map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`sidebar-nav-item ${activeTab === item.id ? 'sidebar-nav-item-active' : ''}`}
          >
            <item.icon size={20} />
            {isSidebarOpen && <span>{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-nav-item">
          <LogOut size={20} />
          {isSidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  // Dashboard Overview Component
  const DashboardOverview = () => (
    <div className="dashboard-overview">
      {/* Welcome Section */}
      <div className="welcome-section">
        <h1 className="welcome-title">Welcome back, {studentData?.personalInfo?.fullName || 'Student'}!</h1>
        <p className="welcome-subtitle">Continue your learning journey today</p>
      </div>

      {/* Quick Stats */}
      <div className="stats-grid">
        <StatCard icon={BookOpen} label="Active Courses" value={courses.filter(c => c.status === 'active').length} color="stat-blue" />
        <StatCard icon={CheckCircle} label="Completed" value={courses.filter(c => c.status === 'completed').length} color="stat-green" />
        <StatCard icon={Clock} label="In Progress" value={assignments.filter(a => a.status === 'pending').length} color="stat-yellow" />
        <StatCard icon={Award} label="Achievements" value={studentData?.achievements?.length || 0} color="stat-purple" />
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-main-grid">
        {/* Upcoming Assignments */}
        <div className="assignments-section">
          <div className="section-header">
            <h2 className="section-title">Upcoming Assignments</h2>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="assignments-list">
            {assignments.slice(0, 5).map(assignment => (
              <div key={assignment._id} className="assignment-item">
                <div className="assignment-info">
                  <div className={`priority-dot priority-${assignment.priority}`} />
                  <div>
                    <h3 className="assignment-title">{assignment.title}</h3>
                    <p className="assignment-course">{assignment.courseName}</p>
                  </div>
                </div>
                <div className="assignment-due">
                  <p className="due-date">{new Date(assignment.dueDate).toLocaleDateString()}</p>
                  <p className="time-remaining">{assignment.timeRemaining}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="activity-section">
          <h2 className="section-title">Recent Activity</h2>
          <div className="activity-list">
            {notifications.slice(0, 6).map(notification => (
              <div key={notification._id} className="activity-item">
                <div className={`activity-icon activity-${notification.type}`}>
                  <Bell size={16} />
                </div>
                <div className="activity-content">
                  <p className="activity-title">{notification.title}</p>
                  <p className="activity-message">{notification.message}</p>
                  <p className="activity-time">{notification.timeAgo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Current Courses */}
      <div className="courses-section">
        <h2 className="section-title">Continue Learning</h2>
        <div className="courses-grid">
          {courses.filter(c => c.status === 'active').slice(0, 3).map(course => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );

  // Profile Component
  const ProfileView = () => (
    <div className="profile-view">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {studentData?.personalInfo?.fullName?.charAt(0) || 'S'}
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{studentData?.personalInfo?.fullName}</h2>
            <p className="profile-email">{studentData?.personalInfo?.email}</p>
            <p className="profile-id">Student ID: {studentData?.studentId}</p>
          </div>
          <button className="edit-profile-btn">
            Edit Profile
          </button>
        </div>

        <div className="profile-details-grid">
          <InfoSection title="Personal Information">
            <InfoItem label="Phone" value={studentData?.personalInfo?.phone} />
            <InfoItem label="Date of Birth" value={studentData?.personalInfo?.dateOfBirth} />
            <InfoItem label="Gender" value={studentData?.personalInfo?.gender} />
            <InfoItem label="Address" value={`${studentData?.address?.city}, ${studentData?.address?.state}`} />
          </InfoSection>

          <InfoSection title="Academic Information">
            <InfoItem label="Category" value={studentData?.education?.studentCategory} />
            <InfoItem label="Enrollment Date" value={studentData?.enrollmentDate} />
            <InfoItem label="Current GPA" value={studentData?.academicInfo?.gpa || 'N/A'} />
            <InfoItem label="Credits Completed" value={studentData?.academicInfo?.creditsCompleted || 0} />
          </InfoSection>
        </div>
      </div>

      {/* Security Settings */}
      <div className="security-section">
        <h3 className="section-title">Security Settings</h3>
        <div className="security-options">
          <button className="security-option">
            <span>Change Password</span>
            <ChevronRight size={20} />
          </button>
          <button className="security-option">
            <span>Enable Two-Factor Authentication</span>
            <ChevronRight size={20} />
          </button>
          <button className="security-option">
            <span>Manage Devices</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );

  // Courses View Component
  const CoursesView = () => (
    <div className="courses-view">
      <div className="courses-header">
        <h2 className="page-title">My Courses</h2>
        <div className="courses-actions">
          <div className="search-box">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search courses..."
              className="search-input"
            />
          </div>
          <button className="filter-btn">
            <Filter size={20} />
            Filter
          </button>
        </div>
      </div>

      {/* Course Tabs */}
      <div className="course-tabs">
        {['All', 'Active', 'Completed', 'Archived'].map(tab => (
          <button
            key={tab}
            className={`course-tab ${tab === 'All' ? 'course-tab-active' : ''}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="courses-grid-full">
        {courses.map(course => (
          <div key={course._id} className="course-card-full">
            <div className="course-image">
              <div className="course-thumbnail"></div>
              <span className={`course-status course-status-${course.status}`}>
                {course.status}
              </span>
            </div>
            <div className="course-content">
              <h3 className="course-title">{course.title}</h3>
              <p className="course-instructor">{course.instructor}</p>

              {/* Progress Bar */}
              <div className="course-progress">
                <div className="progress-header">
                  <span className="progress-label">Progress</span>
                  <span className="progress-value">{course.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <div className="course-footer">
                <div className="course-duration">
                  <Clock size={16} />
                  <span>{course.duration}</span>
                </div>
                <button className="continue-btn">
                  Continue
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Progress View Component
  const ProgressView = () => (
    <div className="progress-view">
      <h2 className="page-title">Academic Progress</h2>

      {/* Overall Progress */}
      <div className="progress-stats-grid">
        <div className="progress-stat-card">
          <div className="stat-header">
            <h3 className="stat-label">Overall GPA</h3>
            <TrendingUp className="stat-icon stat-icon-success" size={24} />
          </div>
          <p className="stat-value">{studentData?.academicInfo?.gpa || '0.00'}</p>
          <p className="stat-description">Out of 4.0</p>
        </div>

        <div className="progress-stat-card">
          <div className="stat-header">
            <h3 className="stat-label">Completion Rate</h3>
            <Target className="stat-icon stat-icon-info" size={24} />
          </div>
          <p className="stat-value">{studentData?.academicInfo?.completionRate || '0'}%</p>
          <p className="stat-description">Courses completed</p>
        </div>

        <div className="progress-stat-card">
          <div className="stat-header">
            <h3 className="stat-label">Study Hours</h3>
            <Clock className="stat-icon stat-icon-warning" size={24} />
          </div>
          <p className="stat-value">{studentData?.academicInfo?.studyHours || '0'}</p>
          <p className="stat-description">This month</p>
        </div>
      </div>

      {/* Course Performance */}
      <div className="performance-section">
        <h3 className="section-title">Course Performance</h3>
        <div className="performance-list">
          {courses.map(course => (
            <div key={course._id} className="performance-item">
              <div className="performance-header">
                <h4 className="course-name">{course.title}</h4>
                <span className="course-grade">{course.grade || 'In Progress'}</span>
              </div>
              <div className="performance-stats">
                <div className="performance-stat">
                  <p className="stat-name">Assignments</p>
                  <p className="stat-value">{course.assignments?.completed}/{course.assignments?.total}</p>
                </div>
                <div className="performance-stat">
                  <p className="stat-name">Attendance</p>
                  <p className="stat-value">{course.attendance}%</p>
                </div>
                <div className="performance-stat">
                  <p className="stat-name">Quiz Average</p>
                  <p className="stat-value">{course.quizAverage}%</p>
                </div>
                <div className="performance-stat">
                  <p className="stat-name">Progress</p>
                  <p className="stat-value">{course.progress}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills & Achievements */}
      <div className="skills-achievements-grid">
        <div className="skills-section">
          <h3 className="section-title">Skills Developed</h3>
          <div className="skills-list">
            {studentData?.skills?.map(skill => (
              <div key={skill.name} className="skill-item">
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-level">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div
                    className="skill-progress"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="achievements-section">
          <h3 className="section-title">Achievements</h3>
          <div className="achievements-grid">
            {studentData?.achievements?.map(achievement => (
              <div key={achievement.id} className="achievement-item">
                <div className="achievement-icon">
                  <Award size={32} />
                </div>
                <p className="achievement-name">{achievement.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // LMS Connections Component
  const LMSConnectionsView = () => (
    <div className="lms-view">
      <div className="lms-header">
        <div>
          <h2 className="page-title">LMS Connections</h2>
          <p className="page-subtitle">Connect to multiple university learning management systems</p>
        </div>
        <button className="add-connection-btn">
          <Plus size={20} />
          Add New Connection
        </button>
      </div>

      {/* Available LMS Platforms */}
      <div className="lms-grid">
        {[
          { name: 'Canvas LMS', logo: '🎨', status: 'connected', university: 'University A' },
          { name: 'Moodle', logo: '📚', status: 'connected', university: 'University B' },
          { name: 'Blackboard', logo: '⬛', status: 'available', university: null },
          { name: 'Google Classroom', logo: '🎓', status: 'available', university: null },
          { name: 'Microsoft Teams', logo: '💼', status: 'available', university: null },
          { name: 'Schoology', logo: '🏫', status: 'available', university: null },
        ].map(lms => (
          <div key={lms.name} className="lms-card">
            <div className="lms-card-header">
              <div className="lms-info">
                <div className="lms-logo">
                  {lms.logo}
                </div>
                <div>
                  <h3 className="lms-name">{lms.name}</h3>
                  {lms.university && (
                    <p className="lms-university">{lms.university}</p>
                  )}
                </div>
              </div>
              <span className={`lms-status lms-status-${lms.status}`}>
                {lms.status}
              </span>
            </div>
            {lms.status === 'connected' ? (
              <div className="lms-actions">
                <button className="lms-access-btn">
                  <ExternalLink size={16} />
                  Access LMS
                </button>
                <button className="lms-sync-btn">
                  Sync Data
                </button>
              </div>
            ) : (
              <button className="lms-connect-btn">
                Connect
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Connected Courses from LMS */}
      <div className="synced-courses-section">
        <h3 className="section-title">Synced LMS Courses</h3>
        <div className="synced-courses-list">
          {lmsConnections.map(connection => (
            <div key={connection._id} className="synced-course-item">
              <div className="course-lms-info">
                <div className="course-lms-icon">
                  <BookOpen size={20} />
                </div>
                <div>
                  <h4 className="course-lms-name">{connection.courseName}</h4>
                  <p className="course-lms-platform">{connection.lmsName} - {connection.university}</p>
                </div>
              </div>
              <div className="course-lms-actions">
                <span className="last-sync">Last synced: {connection.lastSync}</span>
                <button className="lms-access-icon">
                  <ExternalLink size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );



  // Assignments View Component
  const AssignmentsView = () => {
    const dummyAssignmentsData = [
      {
        _id: "1",
        title: "React Portfolio Project",
        courseName: "Web Development Fundamentals",
        dueDate: "2024-12-20",
        priority: "high",
        timeRemaining: "3 days left",
        status: "pending",
        description: "Create a responsive portfolio website using React and modern CSS",
        points: 100,
        submitted: false
      },
      {
        _id: "2",
        title: "Algorithm Analysis Report",
        courseName: "Data Structures & Algorithms",
        dueDate: "2024-12-22",
        priority: "medium",
        timeRemaining: "5 days left",
        status: "pending",
        description: "Analyze time complexity of sorting algorithms",
        points: 85,
        submitted: false
      },
      {
        _id: "3",
        title: "Database Design Document",
        courseName: "Database Management",
        dueDate: "2024-12-18",
        priority: "high",
        timeRemaining: "1 day left",
        status: "pending",
        description: "Design ER diagrams for university database",
        points: 95,
        submitted: false
      },
      {
        _id: "4",
        title: "Mobile App Prototype",
        courseName: "Mobile App Development",
        dueDate: "2024-12-25",
        priority: "medium",
        timeRemaining: "8 days left",
        status: "in-progress",
        description: "Create Flutter app prototype with Firebase",
        points: 150,
        submitted: false
      },
      {
        _id: "5",
        title: "Cloud Deployment Guide",
        courseName: "Cloud Computing",
        dueDate: "2024-12-28",
        priority: "low",
        timeRemaining: "11 days left",
        status: "not-started",
        description: "Deploy application to AWS cloud services",
        points: 120,
        submitted: false
      }
    ];

    return (
      <div className="assignments-view">
        <div className="assignments-header">
          <h2 className="page-title">Assignments</h2>
          <div className="assignments-actions">
            <div className="search-box">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search assignments..."
                className="search-input"
              />
            </div>
            <button className="filter-btn">
              <Filter size={20} />
              Filter
            </button>
          </div>
        </div>

        <div className="assignment-tabs">
          {['All', 'Pending', 'In Progress', 'Completed', 'Overdue'].map(tab => (
            <button
              key={tab}
              className={`assignment-tab ${tab === 'All' ? 'assignment-tab-active' : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="assignments-list-full">
          {dummyAssignmentsData.map(assignment => (
            <div key={assignment._id} className="assignment-card">
              <div className="assignment-card-header">
                <div className="assignment-info">
                  <div className={`priority-dot priority-${assignment.priority}`} />
                  <div>
                    <h3 className="assignment-title">{assignment.title}</h3>
                    <p className="assignment-course">{assignment.courseName}</p>
                  </div>
                </div>
                <div className="assignment-points">
                  <span className="points-badge">{assignment.points} points</span>
                </div>
              </div>

              <p className="assignment-description">{assignment.description}</p>

              <div className="assignment-footer">
                <div className="assignment-due">
                  <Clock size={16} />
                  <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                  <span className="time-remaining">{assignment.timeRemaining}</span>
                </div>
                <div className="assignment-actions">
                  <button className="view-assignment-btn">
                    <Eye size={16} />
                    View Details
                  </button>
                  <button className="submit-assignment-btn">
                    <FileText size={16} />
                    Submit Work
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Schedule View Component
  const ScheduleView = () => {
    const dummyScheduleData = [
      {
        _id: "1",
        title: "Web Development Lecture",
        type: "lecture",
        course: "Web Development Fundamentals",
        date: "2024-12-16",
        time: "10:00 AM - 11:30 AM",
        location: "Room 301",
        instructor: "Dr. Sarah Johnson"
      },
      {
        _id: "2",
        title: "Algorithms Lab Session",
        type: "lab",
        course: "Data Structures & Algorithms",
        date: "2024-12-16",
        time: "2:00 PM - 4:00 PM",
        location: "Computer Lab B",
        instructor: "Prof. Mike Chen"
      },
      {
        _id: "3",
        title: "Database Workshop",
        type: "workshop",
        course: "Database Management",
        date: "2024-12-17",
        time: "9:00 AM - 12:00 PM",
        location: "Room 205",
        instructor: "Dr. Emily Brown"
      },
      {
        _id: "4",
        title: "Mobile App Q&A",
        type: "qna",
        course: "Mobile App Development",
        date: "2024-12-17",
        time: "3:00 PM - 4:00 PM",
        location: "Online",
        instructor: "Prof. David Wilson"
      },
      {
        _id: "5",
        title: "Cloud Computing Seminar",
        type: "seminar",
        course: "Cloud Computing",
        date: "2024-12-18",
        time: "1:00 PM - 3:00 PM",
        location: "Auditorium",
        instructor: "Dr. Lisa Zhang"
      }
    ];

    return (
      <div className="schedule-view">
        <div className="schedule-header">
          <h2 className="page-title">Class Schedule</h2>
          <div className="schedule-actions">
            <button className="calendar-view-btn">
              <Calendar size={20} />
              Calendar View
            </button>
          </div>
        </div>

        <div className="schedule-grid">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
            <div key={day} className="schedule-day">
              <h3 className="day-title">{day}</h3>
              <div className="day-schedule">
                {dummyScheduleData
                  .filter(item => new Date(item.date).getDay() === ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(day) + 1)
                  .map(event => (
                    <div key={event._id} className={`schedule-event event-${event.type}`}>
                      <div className="event-time">{event.time}</div>
                      <h4 className="event-title">{event.title}</h4>
                      <p className="event-course">{event.course}</p>
                      <p className="event-location">{event.location}</p>
                      <p className="event-instructor">{event.instructor}</p>
                    </div>
                  ))
                }
              </div>
            </div>
          ))}
        </div>

        <div className="upcoming-events">
          <h3 className="section-title">Upcoming Events</h3>
          <div className="events-list">
            {dummyScheduleData.map(event => (
              <div key={event._id} className="event-item">
                <div className="event-date">
                  <div className="event-day">{new Date(event.date).getDate()}</div>
                  <div className="event-month">{new Date(event.date).toLocaleString('default', { month: 'short' })}</div>
                </div>
                <div className="event-details">
                  <h4 className="event-title">{event.title}</h4>
                  <p className="event-time-location">{event.time} • {event.location}</p>
                  <p className="event-course">{event.course}</p>
                </div>
                <button className="join-event-btn">
                  Join
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Grades View Component
  const GradesView = () => {
    const dummyGradesData = [
      {
        course: "Web Development Fundamentals",
        instructor: "Dr. Sarah Johnson",
        currentGrade: "A-",
        assignments: [
          { name: "HTML/CSS Project", grade: "A", weight: 15 },
          { name: "JavaScript Basics", grade: "B+", weight: 20 },
          { name: "React Fundamentals", grade: "A", weight: 25 },
          { name: "Final Project", grade: "A-", weight: 40 }
        ],
        overallScore: 89.5
      },
      {
        course: "Data Structures & Algorithms",
        instructor: "Prof. Mike Chen",
        currentGrade: "B+",
        assignments: [
          { name: "Array Operations", grade: "A-", weight: 10 },
          { name: "Linked Lists", grade: "B", weight: 15 },
          { name: "Sorting Algorithms", grade: "B+", weight: 25 },
          { name: "Final Exam", grade: "B+", weight: 50 }
        ],
        overallScore: 86.2
      },
      {
        course: "Database Management",
        instructor: "Dr. Emily Brown",
        currentGrade: "A",
        assignments: [
          { name: "ER Diagrams", grade: "A", weight: 20 },
          { name: "SQL Queries", grade: "A-", weight: 25 },
          { name: "Normalization", grade: "A", weight: 25 },
          { name: "Final Project", grade: "A", weight: 30 }
        ],
        overallScore: 94.8
      },
      {
        course: "Mobile App Development",
        instructor: "Prof. David Wilson",
        currentGrade: "B",
        assignments: [
          { name: "UI Design", grade: "B+", weight: 20 },
          { name: "Flutter Basics", grade: "B", weight: 25 },
          { name: "API Integration", grade: "B-", weight: 30 },
          { name: "Final App", grade: "In Progress", weight: 25 }
        ],
        overallScore: 82.5
      }
    ];

    return (
      <div className="grades-view">
        <div className="grades-header">
          <h2 className="page-title">Grades & Performance</h2>
          <button className="download-transcript-btn">
            <Download size={20} />
            Download Transcript
          </button>
        </div>

        <div className="grades-summary">
          <div className="overall-gpa">
            <h3>Overall GPA</h3>
            <div className="gpa-score">3.65</div>
            <p>Out of 4.0 Scale</p>
          </div>
          <div className="grade-distribution">
            <h3>Grade Distribution</h3>
            <div className="distribution-chart">
              <div className="grade-bar a-grade">A: 2 courses</div>
              <div className="grade-bar b-grade">B: 2 courses</div>
              <div className="grade-bar c-grade">C: 0 courses</div>
            </div>
          </div>
        </div>

        <div className="course-grades">
          {dummyGradesData.map(course => (
            <div key={course.course} className="course-grade-card">
              <div className="course-grade-header">
                <div>
                  <h3 className="course-name">{course.course}</h3>
                  <p className="course-instructor">{course.instructor}</p>
                </div>
                <div className="course-overall">
                  <span className={`grade-badge grade-${course.currentGrade.toLowerCase().replace('+', 'plus').replace('-', 'minus')}`}>
                    {course.currentGrade}
                  </span>
                  <span className="overall-score">{course.overallScore}%</span>
                </div>
              </div>

              <div className="assignments-breakdown">
                <h4>Assignment Breakdown</h4>
                <div className="assignments-list">
                  {course.assignments.map((assignment, index) => (
                    <div key={index} className="assignment-grade">
                      <span className="assignment-name">{assignment.name}</span>
                      <span className="assignment-weight">{assignment.weight}%</span>
                      <span className={`assignment-grade-value grade-${assignment.grade.toLowerCase().replace('+', 'plus').replace('-', 'minus')}`}>
                        {assignment.grade}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Resources View Component
  const ResourcesView = () => {
    const dummyResourcesData = [
      {
        _id: "1",
        title: "React Documentation",
        type: "document",
        course: "Web Development Fundamentals",
        uploadDate: "2024-12-10",
        size: "2.4 MB",
        downloads: 45,
        icon: File
      },
      {
        _id: "2",
        title: "Algorithms Video Lecture",
        type: "video",
        course: "Data Structures & Algorithms",
        uploadDate: "2024-12-08",
        size: "156 MB",
        downloads: 32,
        icon: Video
      },
      {
        _id: "3",
        title: "Database Design Patterns",
        type: "document",
        course: "Database Management",
        uploadDate: "2024-12-05",
        size: "1.8 MB",
        downloads: 28,
        icon: File
      },
      {
        _id: "4",
        title: "Flutter Setup Guide",
        type: "guide",
        course: "Mobile App Development",
        uploadDate: "2024-12-03",
        size: "3.1 MB",
        downloads: 41,
        icon: FileText
      },
      {
        _id: "5",
        title: "AWS Cloud Tutorial",
        type: "video",
        course: "Cloud Computing",
        uploadDate: "2024-12-01",
        size: "210 MB",
        downloads: 23,
        icon: Video
      },
      {
        _id: "6",
        title: "Office Hours Recording",
        type: "audio",
        course: "Web Development Fundamentals",
        uploadDate: "2024-11-28",
        size: "45 MB",
        downloads: 19,
        icon: Headphones
      }
    ];

    return (
      <div className="resources-view">
        <div className="resources-header">
          <h2 className="page-title">Learning Resources</h2>
          <div className="resources-actions">
            <div className="search-box">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search resources..."
                className="search-input"
              />
            </div>
            <button className="filter-btn">
              <Filter size={20} />
              Filter
            </button>
          </div>
        </div>

        <div className="resource-tabs">
          {['All', 'Documents', 'Videos', 'Audio', 'Guides'].map(tab => (
            <button
              key={tab}
              className={`resource-tab ${tab === 'All' ? 'resource-tab-active' : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="resources-grid">
          {dummyResourcesData.map(resource => (
            <div key={resource._id} className="resource-card">
              <div className="resource-icon">
                <resource.icon size={24} />
              </div>
              <div className="resource-content">
                <h3 className="resource-title">{resource.title}</h3>
                <p className="resource-course">{resource.course}</p>
                <div className="resource-meta">
                  <span className="resource-type">{resource.type}</span>
                  <span className="resource-size">{resource.size}</span>
                  <span className="resource-date">{new Date(resource.uploadDate).toLocaleDateString()}</span>
                </div>
                <div className="resource-downloads">
                  <Download size={14} />
                  <span>{resource.downloads} downloads</span>
                </div>
              </div>
              <div className="resource-actions">
                <button className="download-resource-btn">
                  <Download size={16} />
                  Download
                </button>
                <button className="preview-resource-btn">
                  <Eye size={16} />
                  Preview
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Messages View Component
  const MessagesView = () => {
    const dummyMessagesData = [
      {
        _id: "1",
        sender: "Dr. Sarah Johnson",
        course: "Web Development Fundamentals",
        subject: "Project Submission Reminder",
        message: "Just a reminder that your React portfolio project is due this Friday. Please make sure to submit through the LMS.",
        timestamp: "2024-12-15T10:30:00",
        read: false,
        type: "instructor"
      },
      {
        _id: "2",
        sender: "Prof. Mike Chen",
        course: "Data Structures & Algorithms",
        subject: "Office Hours Change",
        message: "This week's office hours will be moved to Thursday 2-4 PM due to faculty meeting.",
        timestamp: "2024-12-14T15:45:00",
        read: true,
        type: "instructor"
      },
      {
        _id: "3",
        sender: "Study Group",
        course: "Database Management",
        subject: "Group Meeting Tomorrow",
        message: "Don't forget we're meeting tomorrow in the library to work on the database project together.",
        timestamp: "2024-12-14T12:20:00",
        read: true,
        type: "group"
      },
      {
        _id: "4",
        sender: "Admin Office",
        course: null,
        subject: "Tuition Payment Confirmation",
        message: "Your tuition payment for Spring 2024 has been processed successfully.",
        timestamp: "2024-12-13T09:15:00",
        read: true,
        type: "admin"
      },
      {
        _id: "5",
        sender: "Dr. Emily Brown",
        course: "Database Management",
        subject: "Quiz Results Available",
        message: "Your last quiz results are now available on the portal. Great job on the normalization questions!",
        timestamp: "2024-12-12T16:30:00",
        read: true,
        type: "instructor"
      }
    ];

    return (
      <div className="messages-view">
        <div className="messages-header">
          <h2 className="page-title">Messages</h2>
          <button className="compose-message-btn">
            <Plus size={20} />
            Compose
          </button>
        </div>

        <div className="messages-container">
          <div className="messages-sidebar">
            <div className="message-folders">
              {['Inbox', 'Sent', 'Drafts', 'Archived'].map(folder => (
                <button key={folder} className={`message-folder ${folder === 'Inbox' ? 'active' : ''}`}>
                  {folder}
                </button>
              ))}
            </div>
          </div>

          <div className="messages-content">
            <div className="messages-list">
              {dummyMessagesData.map(message => (
                <div key={message._id} className={`message-item ${!message.read ? 'unread' : ''}`}>
                  <div className="message-sender">
                    <div className="sender-avatar">
                      {message.sender.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="sender-info">
                      <h4 className="sender-name">{message.sender}</h4>
                      {message.course && <p className="message-course">{message.course}</p>}
                    </div>
                  </div>
                  <div className="message-preview">
                    <h4 className="message-subject">{message.subject}</h4>
                    <p className="message-excerpt">{message.message}</p>
                  </div>
                  <div className="message-meta">
                    <span className="message-time">
                      {new Date(message.timestamp).toLocaleDateString()}
                    </span>
                    <span className={`message-type message-type-${message.type}`}>
                      {message.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Payments View Component
  const PaymentsView = () => {
    const dummyPaymentsData = [
      {
        _id: "1",
        description: "Spring 2024 Tuition",
        amount: 4500.00,
        dueDate: "2024-01-15",
        status: "paid",
        paymentDate: "2024-01-10",
        method: "Credit Card",
        reference: "TUI2024001"
      },
      {
        _id: "2",
        description: "Technology Fee",
        amount: 250.00,
        dueDate: "2024-01-20",
        status: "paid",
        paymentDate: "2024-01-15",
        method: "Bank Transfer",
        reference: "TECH2024001"
      },
      {
        _id: "3",
        description: "Library Fee",
        amount: 75.00,
        dueDate: "2024-02-01",
        status: "pending",
        paymentDate: null,
        method: null,
        reference: "LIB2024001"
      },
      {
        _id: "4",
        description: "Summer 2024 Tuition",
        amount: 2200.00,
        dueDate: "2024-05-15",
        status: "upcoming",
        paymentDate: null,
        method: null,
        reference: "TUI2024002"
      },
      {
        _id: "5",
        description: "Graduation Fee",
        amount: 150.00,
        dueDate: "2024-04-30",
        status: "upcoming",
        paymentDate: null,
        method: null,
        reference: "GRAD2024001"
      }
    ];

    return (
      <div className="payments-view">
        <div className="payments-header">
          <h2 className="page-title">Payments & Fees</h2>
          <div className="payment-summary">
            <div className="balance-card">
              <h3>Current Balance</h3>
              <div className="balance-amount">$325.00</div>
              <p>Due by Feb 1, 2024</p>
            </div>
          </div>
        </div>

        <div className="payments-tabs">
          {['All', 'Pending', 'Paid', 'Upcoming'].map(tab => (
            <button
              key={tab}
              className={`payment-tab ${tab === 'All' ? 'payment-tab-active' : ''}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="payments-list">
          {dummyPaymentsData.map(payment => (
            <div key={payment._id} className="payment-item">
              <div className="payment-info">
                <div className="payment-description">
                  <h3 className="payment-title">{payment.description}</h3>
                  <p className="payment-reference">Ref: {payment.reference}</p>
                </div>
                <div className="payment-amount">
                  <span className="amount">${payment.amount.toFixed(2)}</span>
                  <span className="due-date">Due: {new Date(payment.dueDate).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="payment-status">
                <span className={`status-badge status-${payment.status}`}>
                  {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                </span>
                {payment.status === 'paid' && (
                  <div className="payment-details">
                    <span>Paid on {new Date(payment.paymentDate).toLocaleDateString()}</span>
                    <span>via {payment.method}</span>
                  </div>
                )}
                {payment.status === 'pending' && (
                  <button className="pay-now-btn">
                    Pay Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="payment-methods">
          <h3 className="section-title">Payment Methods</h3>
          <div className="methods-list">
            <div className="payment-method">
              <div className="method-info">
                <div className="method-icon">💳</div>
                <div>
                  <h4>Credit Card</h4>
                  <p>**** **** **** 1234</p>
                </div>
              </div>
              <button className="edit-method-btn">Edit</button>
            </div>
            <div className="payment-method">
              <div className="method-info">
                <div className="method-icon">🏦</div>
                <div>
                  <h4>Bank Account</h4>
                  <p>**** 6789</p>
                </div>
              </div>
              <button className="edit-method-btn">Edit</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Settings View Component
  const SettingsView = () => {
    const [notifications, setNotifications] = useState({
      email: true,
      push: true,
      sms: false,
      assignmentReminders: true,
      gradeUpdates: true,
      courseAnnouncements: true
    });

    const handleNotificationChange = (key) => {
      setNotifications(prev => ({
        ...prev,
        [key]: !prev[key]
      }));
    };

    return (
      <div className="settings-view">
        <div className="settings-header">
          <h2 className="page-title">Settings</h2>
        </div>

        <div className="settings-sections">
          <div className="settings-section">
            <h3 className="section-title">Notification Preferences</h3>
            <div className="notification-settings">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="notification-setting">
                  <label className="setting-label">
                    <span className="setting-text">
                      {key.split(/(?=[A-Z])/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    </span>
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={() => handleNotificationChange(key)}
                      className="setting-toggle"
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="settings-section">
            <h3 className="section-title">Appearance</h3>
            <div className="appearance-settings">
              <div className="theme-setting">
                <label className="setting-label">
                  <span className="setting-text">Theme</span>
                  <select className="theme-select">
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="auto">Auto</option>
                  </select>
                </label>
              </div>
              <div className="font-setting">
                <label className="setting-label">
                  <span className="setting-text">Font Size</span>
                  <select className="font-select">
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </label>
              </div>
            </div>
          </div>

          <div className="settings-section">
            <h3 className="section-title">Privacy & Security</h3>
            <div className="privacy-settings">
              <button className="privacy-option">
                <span>Change Password</span>
                <ChevronRight size={20} />
              </button>
              <button className="privacy-option">
                <span>Two-Factor Authentication</span>
                <ChevronRight size={20} />
              </button>
              <button className="privacy-option">
                <span>Data Export</span>
                <ChevronRight size={20} />
              </button>
              <button className="privacy-option">
                <span>Delete Account</span>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="settings-section">
            <h3 className="section-title">About</h3>
            <div className="about-info">
              <div className="about-item">
                <span className="about-label">App Version</span>
                <span className="about-value">2.1.0</span>
              </div>
              <div className="about-item">
                <span className="about-label">Last Updated</span>
                <span className="about-value">December 15, 2024</span>
              </div>
              <div className="about-item">
                <span className="about-label">Support Email</span>
                <span className="about-value">support@goeducated.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Helper Components
  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="stat-card">
      <div className="stat-content">
        <div>
          <p className="stat-label">{label}</p>
          <p className="stat-value">{value}</p>
        </div>
        <div className={`stat-icon-container ${color}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );

  const CourseCard = ({ course }) => (
    <div className="course-card">
      <div className="course-card-header">
        <div className="course-icon">
          <BookOpen size={24} />
        </div>
        <div className="course-card-info">
          <h3 className="course-card-title">{course.title}</h3>
          <p className="course-card-instructor">{course.instructor}</p>
        </div>
      </div>
      <div className="course-card-progress">
        <div className="progress-header">
          <span>Progress</span>
          <span className="progress-percent">{course.progress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${course.progress}%` }} />
        </div>
      </div>
      <button className="continue-learning-btn">
        Continue Learning
      </button>
    </div>
  );

  const InfoSection = ({ title, children }) => (
    <div className="info-section">
      <h3 className="info-section-title">{title}</h3>
      <div className="info-items">
        {children}
      </div>
    </div>
  );

  const InfoItem = ({ label, value }) => (
    <div className="info-item">
      <span className="info-label">{label}</span>
      <span className="info-value">{value || 'N/A'}</span>
    </div>
  );

  // Main Render
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar />

      {/* Main Content */}
      <div className={`main-content ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        {/* Top Navigation */}
        <div className="top-nav">
          <div className="nav-left">
            <h1 className="page-title">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h1>
          </div>
          <div className="nav-right">
            <button className="nav-icon-btn">
              <Bell size={20} />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="notification-badge"></span>
              )}
            </button>
            <div className="user-profile">
              <div className="user-avatar">
                {studentData?.personalInfo?.fullName?.charAt(0) || 'S'}
              </div>
              <div className="user-info">
                <p className="user-name">{studentData?.personalInfo?.fullName}</p>
                <p className="user-role">Student</p>
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="page-content">
          {activeTab === 'dashboard' && <DashboardOverview />}
          {activeTab === 'profile' && <ProfileView />}
          {activeTab === 'courses' && <CoursesView />}
          {activeTab === 'progress' && <ProgressView />}
          {activeTab === 'lms' && <LMSConnectionsView />}
          {activeTab === 'assignments' && <AssignmentsView />}
          {activeTab === 'schedule' && <ScheduleView />}
          {activeTab === 'grades' && <GradesView />}
          {activeTab === 'resources' && <ResourcesView />}
          {activeTab === 'messages' && <MessagesView />}
          {activeTab === 'payments' && <PaymentsView />}
          {activeTab === 'settings' && <SettingsView />}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;