import React, { useState, useEffect } from 'react';
import { Award, TrendingUp, Download, Filter } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

const GradesView = () => {
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchGrades();
  }, []);

  const fetchGrades = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/grades`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      if (data.success) setGrades(data.data);
    } catch (error) {
      console.error('Error fetching grades:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateGPA = () => {
    const validGrades = grades.filter(grade => grade.grade && !isNaN(parseFloat(grade.grade)));
    if (validGrades.length === 0) return '0.00';
    
    const total = validGrades.reduce((sum, grade) => sum + parseFloat(grade.grade), 0);
    return (total / validGrades.length).toFixed(2);
  };

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading grades...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <div className="sd-header-row">
        <div>
          <h2>Grades & Transcript</h2>
          <p className="muted">Your academic performance overview</p>
        </div>
        <div className="sd-actions">
          <button className="sd-btn">
            <Filter size={16} />
            Filter
          </button>
          <button className="sd-btn sd-btn-primary">
            <Download size={16} />
            Export Transcript
          </button>
        </div>
      </div>

      <div className="sd-grid">
        <div className="sd-card">
          <div className="sd-row">
            <div><h3>Current GPA</h3></div>
            <div><TrendingUp size={20} /></div>
          </div>
          <div className="sd-gpa">{calculateGPA()}</div>
        </div>

        <div className="sd-card">
          <div className="sd-row">
            <div><h3>Courses Completed</h3></div>
            <div><Award size={20} /></div>
          </div>
          <div className="sd-gpa">{grades.filter(g => g.status === 'completed').length}</div>
        </div>

        <div className="sd-card">
          <div className="sd-row">
            <div><h3>In Progress</h3></div>
            <div><Award size={20} /></div>
          </div>
          <div className="sd-gpa">{grades.filter(g => g.status === 'in-progress').length}</div>
        </div>
      </div>

      <div className="sd-card">
        <h3>Course Grades</h3>
        <div className="sd-grades-table">
          <div className="sd-table-header">
            <div>Course</div>
            <div>Instructor</div>
            <div>Grade</div>
            <div>Status</div>
            <div>Last Updated</div>
          </div>
          <div className="sd-table-body">
            {grades.map(grade => (
              <div key={grade._id} className="sd-table-row">
                <div className="sd-grade-course">
                  <div className="sd-grade-course-name">{grade.courseName}</div>
                  <div className="muted">{grade.courseCode}</div>
                </div>
                <div>{grade.instructor}</div>
                <div>
                  <span className={`sd-grade-value ${grade.grade >= 90 ? 'excellent' : grade.grade >= 80 ? 'good' : 'average'}`}>
                    {grade.grade || '--'}
                  </span>
                </div>
                <div>
                  <span className={`sd-status ${grade.status}`}>{grade.status}</span>
                </div>
                <div>{grade.updatedAt ? new Date(grade.updatedAt).toLocaleDateString() : '--'}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GradesView;