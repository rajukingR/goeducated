import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { NavbarMain } from "./NavbarMain";
import { Sidebar } from "./Sidebar";
import "./DashboardLayout.css";

export const DashboardLayout = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 769; // 768px and below is mobile
      setIsMobile(mobile);
      
      // On desktop, sidebar should always be open
      if (!mobile) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Control body scroll when sidebar is open on mobile
  useEffect(() => {
    if (isMobile) {
      if (sidebarOpen) {
        document.body.classList.add('sidebar-open');
      } else {
        document.body.classList.remove('sidebar-open');
      }
    }
    
    return () => {
      document.body.classList.remove('sidebar-open');
    };
  }, [sidebarOpen, isMobile]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    if (isMobile && sidebarOpen) {
      setSidebarOpen(false);
    }
  };

  const handleOverlayClick = () => {
    closeSidebar();
  };

  // Determine sidebar class based on device and state
  const getSidebarClass = () => {
    if (isMobile) {
      return sidebarOpen ? 'dashboard-sidebar sidebar-open' : 'dashboard-sidebar sidebar-mobile-hidden';
    }
    return 'dashboard-sidebar'; // Always visible on desktop
  };

  return (
    <div className="dashboard-layout">
      {/* Sticky Navbar */}
      <div className="dashboard-navbar">
        <NavbarMain onMenuToggle={toggleSidebar} isSidebarOpen={sidebarOpen} />
      </div>

      <div className="dashboard-main-container">
        {/* Sidebar with responsive behavior */}
        <div className={getSidebarClass()}>
          {/* Close button for mobile */}
          {isMobile && (
            <button 
              className="sidebar-close-btn"
              onClick={closeSidebar}
              aria-label="Close sidebar"
            >
              ×
            </button>
          )}
          <Sidebar onItemClick={closeSidebar} />
        </div>

        {/* Overlay for mobile sidebar */}
        {isMobile && (
          <div 
            className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`} 
            onClick={handleOverlayClick}
          ></div>
        )}

        {/* Scrollable Content Area */}
        <div className="dashboard-content" onClick={closeSidebar}>
          <Outlet />

          {/* ✅ Default Welcome Message */}
          {location.pathname === "/dashboard" && (
            <div className="welcome-message">
              <h2>Welcome to GoEducated Dashboard 🎓</h2>
              <p>
                Manage your content, view reports, and explore features all in
                one place.
              </p>
            </div>
          )}
        </div>


        
      </div>
    </div>
  );
};