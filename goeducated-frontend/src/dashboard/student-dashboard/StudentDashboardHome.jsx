import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle, Clock, Award, Bell, StatCard  } from 'lucide-react';
import { studentApi } from '../services/studentApi';

const StudentDashboardHome = () => {
  const [studentData, setStudentData] = useState(null);
  const [courses, setCourses] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [profileRes, coursesRes, notificationsRes, assignmentsRes] = await Promise.all([
        studentApi.getProfile(),
        studentApi.getCourses(),
        studentApi.getNotifications(),
        studentApi.getAssignments()
      ]);

      if (profileRes.success) setStudentData(profileRes.data);
      if (coursesRes.success) setCourses(coursesRes.data);
      if (notificationsRes.success) setNotifications(notificationsRes.data);
      if (assignmentsRes.success) setAssignments(assignmentsRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Use the same DashboardOverview component from your original code
  const DashboardOverview = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg p-6">
        <h1 className="text-3xl font-bold">Welcome back, {studentData?.personalInfo?.fullName || 'Student'}!</h1>
        <p className="mt-2 text-blue-100">Continue your learning journey today</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={BookOpen} label="Active Courses" value={courses.filter(c => c.status === 'active').length} color="bg-blue-500" />
        <StatCard icon={CheckCircle} label="Completed" value={courses.filter(c => c.status === 'completed').length} color="bg-green-500" />
        <StatCard icon={Clock} label="In Progress" value={assignments.filter(a => a.status === 'pending').length} color="bg-yellow-500" />
        <StatCard icon={Award} label="Achievements" value={studentData?.achievements?.length || 0} color="bg-purple-500" />
      </div>

      {/* Rest of your DashboardOverview component */}
      {/* ... */}
    </div>
  );

  if (loading) {
    return <div>Loading...</div>;
  }

  return <DashboardOverview />;
};

export default StudentDashboardHome;