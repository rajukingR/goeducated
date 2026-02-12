import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/app-home/registrationSlice";
import { studentApi } from "./services/studentApi";
import { useMobilemenu } from "../lib/hooks/useMobilemenu";
import { useStickyHeader } from "../lib/hooks/useStickyHeader";
import "./DashboardLayout.css";

export const NavbarMain = ({ onMenuToggle }) => {
  useMobilemenu();
  useStickyHeader();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.register);

  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotificationsDropdown, setShowNotificationsDropdown] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const userDropdownRef = useRef(null);
  const notificationsDropdownRef = useRef(null);

  // Dummy notifications data
  const dummyNotifications = [
    {
      id: 1,
      message: "Your assignment 'Math Homework' is due tomorrow",
      type: "assignment",
      read: false,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      link: "/dashboard/assignments"
    },
    {
      id: 2,
      message: "New course 'Advanced JavaScript' has been added to your dashboard",
      type: "course",
      read: false,
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      link: "/dashboard/courses"
    },
    {
      id: 3,
      message: "You received a new message from your instructor",
      type: "message",
      read: false,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      link: "/dashboard/messages"
    }
  ];

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const data = await studentApi.getNotifications();
      
      if (data && (data.notifications || data.length > 0)) {
        const apiNotifications = data.notifications || data;
        setNotifications(apiNotifications);
        const unread = apiNotifications.filter(notification => !notification.read).length;
        setUnreadCount(unread);
      } else {
        setNotifications(dummyNotifications);
        const unread = dummyNotifications.filter(notification => !notification.read).length;
        setUnreadCount(unread);
      }
    } catch (error) {
      console.error("Error fetching notifications:", error);
      setNotifications(dummyNotifications);
      const unread = dummyNotifications.filter(notification => !notification.read).length;
      setUnreadCount(unread);
    } finally {
      setLoading(false);
    }
  };

  // Mark notification as read
  const markAsRead = async (notificationId) => {
    try {
      setNotifications(prev => 
        prev.map(notification => 
          notification.id === notificationId 
            ? { ...notification, read: true }
            : notification
        )
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  // Mark all as read
  const markAllAsRead = async () => {
    try {
      setNotifications(prev => 
        prev.map(notification => ({ ...notification, read: true }))
      );
      setUnreadCount(0);
    } catch (error) {
      console.error("Error marking all notifications as read:", error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        userDropdownRef.current &&
        !userDropdownRef.current.contains(event.target) &&
        notificationsDropdownRef.current &&
        !notificationsDropdownRef.current.contains(event.target)
      ) {
        setShowUserDropdown(false);
        setShowNotificationsDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleUserDropdown = () => {
    setShowUserDropdown((prev) => !prev);
    setShowNotificationsDropdown(false);
  };

  const toggleNotificationsDropdown = () => {
    setShowNotificationsDropdown((prev) => !prev);
    setShowUserDropdown(false);
  };

  const handleProfile = () => {
    navigate("/dashboard/profile");
    setShowUserDropdown(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
    setShowUserDropdown(false);
  };

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
    
    if (notification.link) {
      navigate(notification.link);
    }
    setShowNotificationsDropdown(false);
  };

  // Format time display
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return `${Math.floor(diffInHours * 60)}m ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      return `${Math.floor(diffInHours / 24)}d ago`;
    }
  };

  return (
    <header className="td_site_header td_style_1 td_type_3 td_medium td_heading_color">
      <div className="td_main_header">
        <div className="container-fluid">
          <div className="td_main_header_in">
            {/* Mobile Menu Toggle Button */}
            <button
              className="mobile-menu-toggle"
              onClick={onMenuToggle}
              aria-label="Toggle menu"
            >
              <span className="toggle-bar"></span>
              <span className="toggle-bar"></span>
              <span className="toggle-bar"></span>
            </button>

            {/* Empty div for spacing - logo is now in sidebar */}
            <div></div>

            {/* Right Section with Notification and User Icons */}
            <div className="td_main_header_right">
              {isAuthenticated && user && (
                <>
                  {/* Notifications */}
                  <div className="td_notifications_wrap" ref={notificationsDropdownRef}>
                    <div 
                      className="td_notifications_icon" 
                      onClick={toggleNotificationsDropdown}
                    >
                      <i className="fa-solid fa-bell"></i>
                      {unreadCount > 0 && (
                        <span className="td_notification_badge">{unreadCount}</span>
                      )}
                    </div>

                    {showNotificationsDropdown && (
                      <div className="td_notifications_dropdown">
                        <div className="td_notifications_header">
                          <h4>Notifications</h4>
                          {unreadCount > 0 && (
                            <button 
                              className="td_mark_all_read"
                              onClick={markAllAsRead}
                            >
                              Mark all as read
                            </button>
                          )}
                        </div>
                        
                        <div className="td_notifications_list">
                          {loading ? (
                            <div className="td_loading">Loading notifications...</div>
                          ) : notifications.length > 0 ? (
                            notifications.slice(0, 10).map((notification) => (
                              <div
                                key={notification.id}
                                className={`td_notification_item ${!notification.read ? 'unread' : ''}`}
                                onClick={() => handleNotificationClick(notification)}
                              >
                                <div className="td_notification_content">
                                  <p className="td_notification_text">{notification.message}</p>
                                  <span className="td_notification_time">
                                    {formatTime(notification.createdAt)}
                                  </span>
                                </div>
                                {!notification.read && (
                                  <div className="td_notification_dot"></div>
                                )}
                              </div>
                            ))
                          ) : (
                            <div className="td_no_notifications">
                              No notifications
                            </div>
                          )}
                        </div>
                        
                        <div className="td_notifications_footer">
                          <button 
                            className="td_view_all"
                            onClick={() => {
                              navigate("/dashboard/notifications");
                              setShowNotificationsDropdown(false);
                            }}
                          >
                            View All Notifications
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* User Profile */}
                  <div className="td_user_profile_wrap" ref={userDropdownRef}>
                    <div className="td_user_profile" onClick={toggleUserDropdown}>
                      <span className="td_user_icon">
                        <i className="fa-solid fa-user"></i>
                      </span>
                      <span className="td_user_name">{user.fullName}</span>
                    </div>

                    {showUserDropdown && (
                      <div className="td_user_dropdown">
                        <button onClick={handleProfile} className="td_dropdown_item">
                          <i className="fa-solid fa-user"></i>
                          Profile
                        </button>
                        <button onClick={handleLogout} className="td_dropdown_item">
                          <i className="fa-solid fa-right-from-bracket"></i>
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};