import React, { useState, useEffect } from 'react';
import { Search, Filter } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

const AssignmentsView = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/assignments`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      if (data.success) setAssignments(data.data);
    } catch (error) {
      console.error('Error fetching assignments:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading assignments...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <div className="sd-header-row">
        <h2>Assignments</h2>
        <div className="sd-actions">
          <div className="sd-search">
            <Search size={16} />
            <input placeholder="Search assignments..." />
          </div>
          <button className="sd-btn">Filter</button>
        </div>
      </div>

      <div className="sd-card">
        <div className="sd-assign-list">
          {assignments.map(a => (
            <div key={a._id} className="sd-assignment">
              <div className="sd-assignment-left">
                <div className={`sd-dot ${a.priority}`} />
                <div>
                  <div className="sd-assignment-title">{a.title}</div>
                  <div className="sd-assignment-sub">{a.courseName}</div>
                  <div className="sd-assignment-desc">{a.description}</div>
                </div>
              </div>
              <div className="sd-assignment-right">
                <div className="sd-assignment-due">{a.dueDate ? new Date(a.dueDate).toLocaleDateString() : '-'}</div>
                <div className="sd-assignment-remaining">{a.timeRemaining}</div>
                <div className={`sd-assignment-status ${a.status}`}>{a.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AssignmentsView;