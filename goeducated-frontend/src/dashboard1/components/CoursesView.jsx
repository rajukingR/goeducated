import React, { useState, useEffect } from 'react';
import { Search, Filter, Clock } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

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

const CoursesView = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState(""); // ← SEARCH STATE

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const token = getToken();
    
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/courses`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      if (data.success) setCourses(data.data);

    } catch (error) {
      console.error('Error fetching courses:', error);

    } finally {
      setLoading(false);
    }
  };

  /** -------------------------
   *     FILTER COURSES
   * -------------------------- */

  const filteredCourses = courses
    // Filter by TAB
    .filter(course => {
      if (activeTab === 'All') return true;
      return course.status === activeTab.toLowerCase();
    })
    // Filter by SEARCH
    .filter(course =>
      course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor?.toLowerCase().includes(searchTerm.toLowerCase())
    );

  /** ------------------------- */

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading courses...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <div className="sd-header-row">
        <h2>My Courses</h2>

        <div className="sd-actions">
          {/* SEARCH BAR */}
          <div className="sd-search">
            <Search size={16} />
            <input
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}  // 💥 WORKING SEARCH
            />
          </div>

          <button className="sd-btn">Filter</button>
        </div>
      </div>

      <div className="sd-tabs">
        {['All', 'Active', 'Completed', 'Archived'].map(tab => (
          <button 
            key={tab} 
            className={`sd-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* COURSE GRID */}
      <div className="sd-grid sd-courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map(course => (
            <CourseCard key={course._id} course={course} />
          ))
        ) : (
          <p className="no-data-text">No courses found.</p>
        )}
      </div>
    </div>
  );
};


export default CoursesView;