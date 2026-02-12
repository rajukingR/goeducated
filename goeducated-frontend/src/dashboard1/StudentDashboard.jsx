import React, { useState, useEffect } from 'react';
import { Bell, Menu, X, Home, User, BookOpen, Calendar, BarChart3, MessageSquare, CreditCard, FileText, Award, Settings, LogOut, ExternalLink } from 'lucide-react';

import './StudentDashboard.css';
const baseURL = import.meta.env.VITE_B_END;
import Logo from "../assets/img/gologo.png";

// Import separate view components
import DashboardOverview from './components/DashboardOverview';
import ProfileView from './components/ProfileView';
import CoursesView from './components/CoursesView';
import ProgressView from './components/ProgressView';
import AssignmentsView from './components/AssignmentsView';
import ScheduleView from './components/ScheduleView';
import GradesView from './components/GradesView';
import ResourcesView from './components/ResourcesView';
import MessagesView from './components/MessagesView';
import PaymentsView from './components/PaymentsView';
import LMSConnectionsView from './components/LMSConnectionsView';
import SettingsView from './components/SettingsView';

const StudentDashboard = () => {
  // State Management
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get token from localStorage
  const getToken = () => {
    return localStorage.getItem('usertoken');
  };

  // Fetch student data on component mount
  useEffect(() => {
    fetchStudentData();
  }, []);

  const fetchStudentData = async () => {
    const token = getToken();
    if (!token) {
      console.error('No token found');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${baseURL}/student/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      if (data.success) setStudentData(data.data);
    } catch (error) {
      console.error('Error fetching student data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Navigation handler
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  // Sidebar Component
  const Sidebar = () => (
    <aside className={`sd-sidebar ${isSidebarOpen ? 'open' : 'collapsed'}`}>
      <div className="sd-sidebar-top">
        {isSidebarOpen && (
          <img
            src={Logo}
            alt="GoEducated Logo"
            className="sd-brand-logo"
          />
        )}

        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="sd-toggle-btn"
          aria-label="toggle sidebar"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav className="sd-nav">
        {[
          { id: 'dashboard', icon: Home, label: 'Dashboard' },
          { id: 'profile', icon: User, label: 'Profile' },
          { id: 'courses', icon: BookOpen, label: 'My Courses' },
          { id: 'progress', icon: BarChart3, label: 'Progress' },
          { id: 'assignments', icon: FileText, label: 'Assignments' },
          { id: 'schedule', icon: Calendar, label: 'Schedule' },
          { id: 'grades', icon: Award, label: 'Grades' },
          { id: 'resources', icon: ExternalLink, label: 'Resources' },
          { id: 'messages', icon: MessageSquare, label: 'Messages' },
          { id: 'payments', icon: CreditCard, label: 'Payments' },
          { id: 'lms', icon: ExternalLink, label: 'LMS Access' },
          { id: 'settings', icon: Settings, label: 'Settings' },
        ].map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`sd-nav-item ${activeTab === item.id ? 'active' : ''}`}
            >
              <Icon size={18} />
              {isSidebarOpen && <span className="sd-nav-label">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="sd-sidebar-bottom">
        <button className="sd-nav-item logout">
          <LogOut size={18} />
          {isSidebarOpen && <span className="sd-nav-label">Logout</span>}
        </button>
      </div>
    </aside>
  );

  // Main Render
  if (loading) {
    return (
      <div className="sd-loading">
        <div>
          <div className="sd-spinner" />
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="sd-root">
      <Sidebar />

      <main className={`sd-main ${isSidebarOpen ? 'with-sidebar' : 'collapsed-sidebar'}`}>
        <header className="sd-topbar">
          <div className="sd-top-left">
            {/* <h1 className="sd-page-title">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1> */}
          </div>
          <div className="sd-top-right">
            <button className="sd-icon-btn sd-notif">
              <Bell size={18} />
            </button>
            <div className="sd-user">
              <div className="sd-avatar small">{studentData?.personalInfo?.fullName?.charAt(0) || 'S'}</div>
            </div>
          </div>
        </header>

        <div className="sd-content">
          {activeTab === 'dashboard' && <DashboardOverview />}
          {activeTab === 'profile' && <ProfileView />}
          {activeTab === 'courses' && <CoursesView />}
          {activeTab === 'progress' && <ProgressView />}
          {activeTab === 'assignments' && <AssignmentsView />}
          {activeTab === 'schedule' && <ScheduleView />}
          {activeTab === 'grades' && <GradesView />}
          {activeTab === 'resources' && <ResourcesView />}
          {activeTab === 'messages' && <MessagesView />}
          {activeTab === 'payments' && <PaymentsView />}
          {activeTab === 'lms' && <LMSConnectionsView />}
          {activeTab === 'settings' && <SettingsView />}
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;