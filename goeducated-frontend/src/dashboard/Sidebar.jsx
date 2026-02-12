import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaBookOpen,
  FaUserGraduate,
  FaClipboardList,
  FaUserPlus,
  FaChartBar,
  FaCalendarAlt,
  FaAward,
  FaFile,
  FaComments,
  FaCreditCard,
  FaExternalLinkAlt,
  FaCog,
  FaTimes,

} from "react-icons/fa";
import { useSelector } from "react-redux";
import Logo from "../assets/img/gologo.png";

export const Sidebar = ({ onItemClick }) => {
  const location = useLocation();
  const { isAuthenticated, user } = useSelector((state) => state.register);

  const loginRole = user?.roleName === "Admin";

  const studentMenuItems = [
    { path: "/dashboard", label: "Dashboard", icon: <FaHome /> },
    { path: "/dashboard/courses", label: "My Courses", icon: <FaBookOpen /> },
    { path: "/dashboard/progress", label: "Progress", icon: <FaChartBar /> },
    { path: "/dashboard/assignments", label: "Assignments", icon: <FaClipboardList /> },
    { path: "/dashboard/schedule", label: "Schedule", icon: <FaCalendarAlt /> },
    { path: "/dashboard/grades", label: "Grades", icon: <FaAward /> },
    { path: "/dashboard/resources", label: "Resources", icon: <FaFile /> },
    { path: "/dashboard/messages", label: "Messages", icon: <FaComments /> },
    { path: "/dashboard/payments", label: "Payments", icon: <FaCreditCard /> },
    { path: "/dashboard/lms", label: "LMS Access", icon: <FaExternalLinkAlt /> },
    { path: "/dashboard/settings", label: "Settings", icon: <FaCog /> }
  ];

  const AdminMenuItems = [
    { path: "/dashboard", label: "Home", icon: <FaHome /> },
    { path: "/dashboard/students", label: "Students", icon: <FaUserGraduate /> },
    { path: "/dashboard/admin-courses", label: "Courses", icon: <FaBookOpen /> },
    { path: "/dashboard/enquiries", label: "Enquiries", icon: <FaClipboardList /> },
    { path: "/dashboard/student-enrollment", label: "Student Enrollments", icon: <FaUserPlus /> },
    { path: "/dashboard/admin-payments", label: "Payements", icon: <FaCreditCard /> },
  ];

  const itemsToDisplay = loginRole ? AdminMenuItems : studentMenuItems;

  const handleItemClick = () => {
    if (onItemClick) {
      onItemClick();
    }
  };

  return (
    <>
      {/* Logo Section at Top of Sidebar */}
      <div className="sidebar-logo-section">
        <Link to="/" className="sidebar-logo" onClick={handleItemClick}>
          <img src={Logo} alt="GoEducated Logo" />
        </Link>
      </div>

      {/* Navigation Menu */}
      <div className="sidebar-content">
        <nav className="sidebar-nav">
          <ul className="sidebar-menu">
            {itemsToDisplay.map((item) => (
              <li
                key={item.path}
                className={`sidebar-menu-item ${location.pathname === item.path ? "active" : ""
                  }`}
              >
                <Link
                  to={item.path}
                  className="sidebar-menu-link"
                  onClick={handleItemClick}
                >
                  <span className="sidebar-icon">{item.icon}</span>
                  <span className="sidebar-label">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
};