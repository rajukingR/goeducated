import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Plus } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

const ScheduleView = () => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/schedule`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      if (data.success) setSchedule(data.data);
    } catch (error) {
      console.error('Error fetching schedule:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading schedule...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <div className="sd-header-row">
        <h2>My Schedule</h2>
        <button className="sd-btn sd-btn-primary">
          <Plus size={16} />
          Add Event
        </button>
      </div>

      <div className="sd-grid">
        <div className="sd-card">
          <h3>Today's Schedule</h3>
          <div className="sd-schedule-list">
            {schedule.filter(item => {
              const today = new Date().toDateString();
              const itemDate = new Date(item.startTime).toDateString();
              return today === itemDate;
            }).map(item => (
              <div key={item._id} className="sd-schedule-item">
                <div className="sd-schedule-time">
                  <Clock size={14} />
                  {new Date(item.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
                <div className="sd-schedule-details">
                  <div className="sd-schedule-title">{item.title}</div>
                  <div className="sd-schedule-sub">{item.courseName}</div>
                  {item.location && (
                    <div className="sd-schedule-location">
                      <MapPin size={12} />
                      {item.location}
                    </div>
                  )}
                </div>
                <div className={`sd-schedule-type ${item.type}`}>{item.type}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="sd-card">
          <h3>Upcoming Events</h3>
          <div className="sd-schedule-list">
            {schedule.filter(item => new Date(item.startTime) > new Date()).slice(0, 5).map(item => (
              <div key={item._id} className="sd-schedule-item">
                <div className="sd-schedule-date">
                  <Calendar size={14} />
                  {new Date(item.startTime).toLocaleDateString()}
                </div>
                <div className="sd-schedule-details">
                  <div className="sd-schedule-title">{item.title}</div>
                  <div className="sd-schedule-sub">{item.courseName}</div>
                </div>
                <div className={`sd-schedule-type ${item.type}`}>{item.type}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sd-card">
        <h3>Weekly Calendar</h3>
        <div className="sd-calendar-placeholder">
          <Calendar size={48} />
          <p>Weekly calendar view will be displayed here</p>
        </div>
      </div>
    </div>
  );
};

export default ScheduleView;