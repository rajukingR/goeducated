import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentApi } from '../services/studentApi';
import './Notifications.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'unread', 'read'
  const [selectedNotifications, setSelectedNotifications] = useState([]);

  // Dummy data for fallback
  const dummyNotifications = [
    {
      id: 1,
      message: "Your assignment 'Math Homework' is due tomorrow",
      type: "assignment",
      read: false,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      link: "/dashboard/assignments",
      priority: "high"
    },
    {
      id: 2,
      message: "New course 'Advanced JavaScript' has been added to your dashboard",
      type: "course",
      read: false,
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      link: "/dashboard/courses",
      priority: "medium"
    },
    {
      id: 3,
      message: "You received a new message from your instructor Dr. Smith",
      type: "message",
      read: false,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      link: "/dashboard/messages",
      priority: "medium"
    },
    {
      id: 4,
      message: "Your grade for 'Science Quiz' has been published - You scored 95%",
      type: "grade",
      read: true,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      link: "/dashboard/grades",
      priority: "high"
    },
    {
      id: 5,
      message: "Weekly progress report is available for review",
      type: "progress",
      read: true,
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      link: "/dashboard/progress",
      priority: "low"
    },
    {
      id: 6,
      message: "System maintenance scheduled for Saturday 2:00 AM - 4:00 AM",
      type: "system",
      read: true,
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      link: "/dashboard/announcements",
      priority: "medium"
    },
    {
      id: 7,
      message: "Your payment for course 'Web Development' was successful",
      type: "payment",
      read: false,
      createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      link: "/dashboard/payments",
      priority: "medium"
    },
    {
      id: 8,
      message: "Live session 'React Hooks Workshop' starts in 30 minutes",
      type: "live-session",
      read: true,
      createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      link: "/dashboard/live-sessions",
      priority: "high"
    }
  ];

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const data = await studentApi.getNotifications();
      
      if (data && (data.notifications || data.length > 0)) {
        setNotifications(data.notifications || data);
      } else {
        setNotifications(dummyNotifications);
      }
    } catch (error) {
      console.error("Error fetching notifications:", error);
      setNotifications(dummyNotifications);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (notificationId) => {
    try {
      // await studentApi.markNotificationAsRead(notificationId);
      setNotifications(prev =>
        prev.map(notification =>
          notification.id === notificationId
            ? { ...notification, read: true }
            : notification
        )
      );
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  const markAllAsRead = async () => {
    try {
      // await studentApi.markAllNotificationsAsRead();
      setNotifications(prev =>
        prev.map(notification => ({ ...notification, read: true }))
      );
      setSelectedNotifications([]);
    } catch (error) {
      console.error("Error marking all as read:", error);
    }
  };

  const deleteNotification = async (notificationId) => {
    try {
      // await studentApi.deleteNotification(notificationId);
      setNotifications(prev => prev.filter(notification => notification.id !== notificationId));
      setSelectedNotifications(prev => prev.filter(id => id !== notificationId));
    } catch (error) {
      console.error("Error deleting notification:", error);
    }
  };

  const deleteSelected = async () => {
    try {
      // await studentApi.deleteNotifications(selectedNotifications);
      setNotifications(prev => prev.filter(notification => !selectedNotifications.includes(notification.id)));
      setSelectedNotifications([]);
    } catch (error) {
      console.error("Error deleting selected notifications:", error);
    }
  };

  const toggleSelectNotification = (notificationId) => {
    setSelectedNotifications(prev =>
      prev.includes(notificationId)
        ? prev.filter(id => id !== notificationId)
        : [...prev, notificationId]
    );
  };

  const selectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([]);
    } else {
      setSelectedNotifications(filteredNotifications.map(n => n.id));
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'assignment':
        return 'fa-solid fa-file-lines';
      case 'course':
        return 'fa-solid fa-book';
      case 'message':
        return 'fa-solid fa-message';
      case 'grade':
        return 'fa-solid fa-chart-column';
      case 'progress':
        return 'fa-solid fa-chart-line';
      case 'payment':
        return 'fa-solid fa-credit-card';
      case 'live-session':
        return 'fa-solid fa-video';
      case 'system':
        return 'fa-solid fa-gear';
      default:
        return 'fa-solid fa-bell';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ff4757';
      case 'medium':
        return '#ffa502';
      case 'low':
        return '#2ed573';
      default:
        return '#a4b0be';
    }
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now - date;
    const diffInHours = diffInMs / (1000 * 60 * 60);
    const diffInDays = diffInHours / 24;

    if (diffInHours < 1) {
      const minutes = Math.floor(diffInHours * 60);
      return `${minutes}m ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInDays < 7) {
      return `${Math.floor(diffInDays)}d ago`;
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.read;
    if (filter === 'read') return notification.read;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  if (loading) {
    return (
      <div className="notifications-container">
        <div className="notifications-loading">
          <div className="loading-spinner"></div>
          <p>Loading notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <div className="notifications-title-section">
          <h1 className="notifications-title">Notifications</h1>
          <p className="notifications-subtitle">
            You have {unreadCount} unread {unreadCount === 1 ? 'notification' : 'notifications'}
          </p>
        </div>
        
        <div className="notifications-actions">
          {selectedNotifications.length > 0 && (
            <button 
              className="btn btn-danger"
              onClick={deleteSelected}
            >
              <i className="fa-solid fa-trash"></i>
              Delete Selected ({selectedNotifications.length})
            </button>
          )}
          <button 
            className="btn btn-primary"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            <i className="fa-solid fa-check-double"></i>
            Mark All as Read
          </button>
        </div>
      </div>

      <div className="notifications-filters">
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({notifications.length})
          </button>
          <button
            className={`filter-btn ${filter === 'unread' ? 'active' : ''}`}
            onClick={() => setFilter('unread')}
          >
            Unread ({unreadCount})
          </button>
          <button
            className={`filter-btn ${filter === 'read' ? 'active' : ''}`}
            onClick={() => setFilter('read')}
          >
            Read ({notifications.length - unreadCount})
          </button>
        </div>

        <div className="bulk-actions">
          {filteredNotifications.length > 0 && (
            <label className="select-all-checkbox">
              <input
                type="checkbox"
                checked={selectedNotifications.length === filteredNotifications.length}
                onChange={selectAll}
              />
              Select All
            </label>
          )}
        </div>
      </div>

      <div className="notifications-list">
        {filteredNotifications.length === 0 ? (
          <div className="no-notifications">
            <i className="fa-solid fa-bell-slash"></i>
            <h3>No notifications found</h3>
            <p>You're all caught up! New notifications will appear here.</p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`notification-item ${!notification.read ? 'unread' : ''}`}
            >
              <div className="notification-select">
                <input
                  type="checkbox"
                  checked={selectedNotifications.includes(notification.id)}
                  onChange={() => toggleSelectNotification(notification.id)}
                />
              </div>

              <div className="notification-icon">
                <i 
                  className={getNotificationIcon(notification.type)}
                  style={{ color: getPriorityColor(notification.priority) }}
                ></i>
              </div>

              <div 
                className="notification-content"
                onClick={() => {
                  if (!notification.read) {
                    markAsRead(notification.id);
                  }
                  if (notification.link) {
                    window.location.href = notification.link;
                  }
                }}
              >
                <p className="notification-message">{notification.message}</p>
                <div className="notification-meta">
                  <span className="notification-time">
                    {formatTime(notification.createdAt)}
                  </span>
                  <span className="notification-type">{notification.type}</span>
                  {notification.priority && (
                    <span 
                      className="notification-priority"
                      style={{ backgroundColor: getPriorityColor(notification.priority) }}
                    >
                      {notification.priority}
                    </span>
                  )}
                </div>
              </div>

              <div className="notification-actions">
                {!notification.read && (
                  <button
                    className="action-btn mark-read"
                    onClick={() => markAsRead(notification.id)}
                    title="Mark as read"
                  >
                    <i className="fa-solid fa-check"></i>
                  </button>
                )}
                <button
                  className="action-btn delete"
                  onClick={() => deleteNotification(notification.id)}
                  title="Delete notification"
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="notifications-footer">
        <p>
          Showing {filteredNotifications.length} of {notifications.length} notifications
        </p>
      </div>
    </div>
  );
};

export default Notifications;