import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle, Clock, Award, Bell } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

const StatCard = ({ icon: Icon, label, value, colorClass }) => (
  <div className="sd-card sd-stat">
    <div>
      <div className="sd-stat-label">{label}</div>
      <div className="sd-stat-value">{value}</div>
    </div>
    <div className={`sd-stat-icon ${colorClass}`}>
      <Icon size={20} />
    </div>
  </div>
);

const CourseCard = ({ course }) => (
  <div className="sd-course-card">
    <div className="sd-course-thumb">
      {course.courseThumbnail ? <img src={`${baseURL}/uploads/images/${course.courseThumbnail}`} alt={course.title} /> : null}
      <span className={`sd-badge ${course.status}`}>{course.status}</span>
    </div>
    <div className="sd-course-body">
      <h3 className="sd-course-title">{course.title}</h3>
      <p className="sd-course-instructor">{course.instructor}</p>
      <div className="sd-progress">
        <div className="sd-progress-row">
          <span>Progress </span>
          <span className="sd-progress-value">{course.progress}%</span>
        </div>
        <div className="sd-progress-bar">
          <div className="sd-progress-fill" style={{ width: `${course.progress}%` }} />
        </div>
      </div>
      <div className="sd-course-footer">
        <div className="sd-course-meta">
          <Clock size={14} />
          <span className="sd-course-duration">{course.courseDuration}</span>
        </div>
        <button className="sd-btn sd-btn-primary">Continue</button>
      </div>
    </div>
  </div>
);

const DashboardOverview = () => {
  const [studentData, setStudentData] = useState(null);
  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const [profileRes, coursesRes, assignmentsRes, notificationsRes] = await Promise.all([
        fetch(`${baseURL}/student/profile`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`${baseURL}/student/courses`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`${baseURL}/student/assignments`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`${baseURL}/student/notifications`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      const [profileData, coursesData, assignmentsData, notificationsData] = await Promise.all([
        profileRes.json(),
        coursesRes.json(),
        assignmentsRes.json(),
        notificationsRes.json()
      ]);

      if (profileData.success) setStudentData(profileData.data);
      if (coursesData.success) setCourses(coursesData.data);
      if (assignmentsData.success) setAssignments(assignmentsData.data);
      if (notificationsData.success) setNotifications(notificationsData.data);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <div className="sd-welcome">
        <div>
          <h1>Welcome back, {studentData?.personalInfo?.fullName || 'Student'}!</h1>
          <p>Continue your learning journey today</p>
        </div>
      </div>

      <div className="sd-grid sd-stats">
        <StatCard icon={BookOpen} label="Active Courses" value={courses.filter(c => c.status === 'active').length} colorClass="blue" />
        <StatCard icon={CheckCircle} label="Completed" value={courses.filter(c => c.status === 'completed').length} colorClass="green" />
        <StatCard icon={Clock} label="In Progress" value={assignments.filter(a => a.status === 'pending').length} colorClass="yellow" />
        <StatCard icon={Award} label="Achievements" value={studentData?.achievements?.length || 0} colorClass="purple" />
      </div>

      <div className="sd-grid sd-main">
        <div className="sd-card sd-assignments">
          <div className="sd-card-header">
            <h2>Upcoming Assignments</h2>
            <button className="sd-link">View All</button>
          </div>
          <div className="sd-assign-list">
            {assignments.slice(0, 5).map(a => (
              <div key={a._id} className="sd-assignment">
                <div className="sd-assignment-left">
                  <div className={`sd-dot ${a.priority}`} />
                  <div>
                    <div className="sd-assignment-title">{a.title}</div>
                    <div className="sd-assignment-sub">{a.courseName}</div>
                  </div>
                </div>
                <div className="sd-assignment-right">
                  <div className="sd-assignment-due">{a.dueDate ? new Date(a.dueDate).toLocaleDateString() : '-'}</div>
                  <div className="sd-assignment-remaining">{a.timeRemaining}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="sd-card sd-activity">
          <h2>Recent Activity</h2>
          <div className="sd-activity-list">
            {notifications.slice(0, 6).map(n => (
              <div key={n._id} className="sd-activity-item">
                <div className={`sd-activity-icon ${n.type}`}><Bell size={14} /></div>
                <div className="sd-activity-body">
                  <div className="sd-activity-title">{n.title}</div>
                  <div className="sd-activity-msg">{n.message}</div>
                  <div className="sd-activity-time">{new Date(n.createdAt).toLocaleDateString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sd-section sd-courses">
        <h2>Continue Learning</h2>
        <div className="sd-grid sd-courses-grid">
          {courses.filter(c => c.status === 'active').slice(0, 3).map(course => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;