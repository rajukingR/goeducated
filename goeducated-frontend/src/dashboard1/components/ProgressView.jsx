import React, { useState, useEffect } from 'react';
import { TrendingUp, Target, Clock, BarChart3 } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

const ProgressView = () => {
  const [studentData, setStudentData] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchProgressData();
  }, []);

  const fetchProgressData = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const [profileRes, coursesRes] = await Promise.all([
        fetch(`${baseURL}/student/profile`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`${baseURL}/student/courses`, {
          headers: { 'Authorization': `Bearer ${token}` }
        })
      ]);

      const [profileData, coursesData] = await Promise.all([
        profileRes.json(),
        coursesRes.json()
      ]);

      if (profileData.success) setStudentData(profileData.data);
      if (coursesData.success) setCourses(coursesData.data);

    } catch (error) {
      console.error('Error fetching progress data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading progress data...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <h2>Academic Progress</h2>
      
      <div className="sd-grid">
        <div className="sd-card">
          <div className="sd-row">
            <div><h3>Overall GPA</h3></div>
            <div><TrendingUp size={20} /></div>
          </div>
          <div className="sd-gpa">{studentData?.academicInfo?.gpa || '0.00'}</div>
        </div>

        <div className="sd-card">
          <div className="sd-row">
            <div><h3>Completion Rate</h3></div>
            <div><Target size={20} /></div>
          </div>
          <div className="sd-gpa">{studentData?.academicInfo?.completionRate || '0'}%</div>
        </div>

        <div className="sd-card">
          <div className="sd-row">
            <div><h3>Study Hours</h3></div>
            <div><Clock size={20} /></div>
          </div>
          <div className="sd-gpa">{studentData?.academicInfo?.studyHours || '0'}</div>
        </div>
      </div>

      <div className="sd-card">
        <div className="sd-card-header">
          <h3>Course Performance</h3>
          <button className="sd-link">View Detailed Report</button>
        </div>
        <div className="sd-stack">
          {courses.map(course => (
            <div key={course._id} className="sd-course-performance">
              <div className="sd-row">
                <div className="sd-course-title-small">{course.title}</div>
                <div className="sd-course-grade">{course.grade || 'In Progress'}</div>
              </div>
              <div className="sd-grid sd-course-stats">
                <div><div className="muted">Assignments</div><div>{course.assignments?.completed}/{course.assignments?.total}</div></div>
                <div><div className="muted">Attendance</div><div>{course.attendance}%</div></div>
                <div><div className="muted">Quiz Avg</div><div>{course.quizAverage}%</div></div>
                <div><div className="muted">Progress</div><div>{course.progress}%</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sd-card">
        <h3>Progress Analytics</h3>
        <div className="sd-analytics">
          <div className="sd-analytics-chart">
            <div className="sd-chart-placeholder">
              <BarChart3 size={48} />
              <p>Progress charts and analytics will be displayed here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressView;