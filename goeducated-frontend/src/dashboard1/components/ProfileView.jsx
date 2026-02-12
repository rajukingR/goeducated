import React, { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

const ProfileView = () => {
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    const token = getToken();
    if (!token) return;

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
      console.error('Error fetching profile data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <div className="sd-card sd-profile">
        <div className="sd-profile-head">
          <div className="sd-avatar">{studentData?.personalInfo?.fullName?.charAt(0) || 'S'}</div>
          <div className="sd-profile-info">
            <h2>{studentData?.personalInfo?.fullName}</h2>
            <p className="muted">{studentData?.personalInfo?.email}</p>
            <div className="muted">Student ID: {studentData?.studentId}</div>
          </div>
          <button className="sd-btn sd-btn-primary">Edit Profile</button>
        </div>

        <div className="sd-grid">
          <div className="sd-card sd-info">
            <h3>Personal Information</h3>
            <div className="sd-info-list">
              <div className="sd-info-item"><span>Phone</span><span>{studentData?.personalInfo?.phone || 'N/A'}</span></div>
              <div className="sd-info-item"><span>Date of Birth</span><span>{studentData?.personalInfo?.dateOfBirth || 'N/A'}</span></div>
              <div className="sd-info-item"><span>Gender</span><span>{studentData?.personalInfo?.gender || 'N/A'}</span></div>
              <div className="sd-info-item"><span>Address</span><span>{studentData?.address ? `${studentData.address.city}, ${studentData.address.state}` : 'N/A'}</span></div>
            </div>
          </div>

          <div className="sd-card sd-info">
            <h3>Academic Information</h3>
            <div className="sd-info-list">
              <div className="sd-info-item"><span>Category</span><span>{studentData?.education?.studentCategory || 'N/A'}</span></div>
              <div className="sd-info-item"><span>Enrollment Date</span><span>{studentData?.enrollmentDate || 'N/A'}</span></div>
              <div className="sd-info-item"><span>GPA</span><span>{studentData?.academicInfo?.gpa || 'N/A'}</span></div>
              <div className="sd-info-item"><span>Credits</span><span>{studentData?.academicInfo?.creditsCompleted ?? 0}</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="sd-card sd-security">
        <h3>Security Settings</h3>
        <div className="sd-stack">
          <button className="sd-list-btn">Change Password <ChevronRight size={16} /></button>
          <button className="sd-list-btn">Enable Two-Factor Authentication <ChevronRight size={16} /></button>
          <button className="sd-list-btn">Manage Devices <ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;