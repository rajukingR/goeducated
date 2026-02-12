import React, { useState, useEffect } from 'react';
import { ChevronRight, Edit3, Shield, Smartphone, Key } from 'lucide-react';
import './StudentProfile.css';

const StudentProfile = () => {
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  // Dummy Data
  const dummyStudentData = {
    studentId: "STU2024001",
    personalInfo: {
      fullName: "John Alexander Smith",
      email: "john.smith@student.edu",
      phone: "+1 (555) 123-4567",
      dateOfBirth: "2000-05-15",
      gender: "Male"
    },
    address: {
      street: "123 University Avenue",
      city: "Boston",
      state: "Massachusetts",
      zipCode: "02115",
      country: "USA"
    },
    education: {
      studentCategory: "Undergraduate",
      department: "Computer Science",
      major: "Software Engineering",
      semester: "Fall 2024"
    },
    enrollmentDate: "2022-09-01",
    academicInfo: {
      gpa: "3.75",
      creditsCompleted: 96,
      creditsTotal: 120,
      standing: "Senior"
    },
    achievements: [
      { id: 1, name: "Dean's List", year: "2023" },
      { id: 2, name: "Academic Excellence", year: "2022" }
    ],
    skills: [
      { name: "JavaScript", level: 85 },
      { name: "React", level: 78 },
      { name: "Node.js", level: 72 },
      { name: "Python", level: 80 }
    ]
  };

  useEffect(() => {
    // Simulate API call with timeout
    const timer = setTimeout(() => {
      setStudentData(dummyStudentData);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleSaveProfile = () => {
    setIsEditing(false);
    // Here you would typically make an API call to save the data
    console.log('Saving profile data:', studentData);
  };

  // Helper Components
  const InfoSection = ({ title, children, icon }) => (
    <div className="info-section">
      <div className="section-header">
        {icon && <div className="section-icon">{icon}</div>}
        <h3 className="section-title">{title}</h3>
      </div>
      <div className="section-content">
        {children}
      </div>
    </div>
  );

  const InfoItem = ({ label, value, editable = false }) => (
    <div className="info-item">
      <span className="info-label">{label}</span>
      {editable && isEditing ? (
        <input
          type="text"
          value={value || ''}
          onChange={(e) => {/* Handle edit */}}
          className="info-input"
        />
      ) : (
        <span className="info-value">{value || 'N/A'}</span>
      )}
    </div>
  );

  const SecurityButton = ({ icon: Icon, label, onClick }) => (
    <button onClick={onClick} className="security-button">
      <div className="security-button-content">
        <div className="security-icon">
          <Icon size={20} />
        </div>
        <span className="security-label">{label}</span>
      </div>
      <ChevronRight size={20} className="security-arrow" />
    </button>
  );

  // Profile View Component
  const ProfileView = () => (
    <div className="profile-container">
      {/* Header Section */}
      <div className="profile-header">
        <div className="profile-avatar-section">
          <div className="profile-avatar">
            {studentData?.personalInfo?.fullName?.charAt(0) || 'S'}
          </div>
          <div className="profile-info">
            <h1 className="profile-name">{studentData?.personalInfo?.fullName}</h1>
            <p className="profile-email">{studentData?.personalInfo?.email}</p>
            <div className="profile-meta">
              <span className="student-id">Student ID: {studentData?.studentId}</span>
              <span className="academic-standing">{studentData?.academicInfo?.standing}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="edit-profile-button"
        >
          <Edit3 size={18} />
          {isEditing ? 'Cancel Editing' : 'Edit Profile'}
        </button>
      </div>

      {/* Personal & Academic Information */}
      <div className="info-grid">
        <InfoSection 
          title="Personal Information" 
          icon="👤"
        >
          <InfoItem label="Full Name" value={studentData?.personalInfo?.fullName} editable />
          <InfoItem label="Email" value={studentData?.personalInfo?.email} />
          <InfoItem label="Phone" value={studentData?.personalInfo?.phone} editable />
          <InfoItem label="Date of Birth" value={studentData?.personalInfo?.dateOfBirth} />
          <InfoItem label="Gender" value={studentData?.personalInfo?.gender} />
          <InfoItem 
            label="Address" 
            value={`${studentData?.address?.street}, ${studentData?.address?.city}, ${studentData?.address?.state} ${studentData?.address?.zipCode}`} 
            editable 
          />
        </InfoSection>

        <InfoSection 
          title="Academic Information" 
          icon="🎓"
        >
          <InfoItem label="Student Category" value={studentData?.education?.studentCategory} />
          <InfoItem label="Department" value={studentData?.education?.department} />
          <InfoItem label="Major" value={studentData?.education?.major} />
          <InfoItem label="Current Semester" value={studentData?.education?.semester} />
          <InfoItem label="Enrollment Date" value={studentData?.enrollmentDate} />
          <InfoItem label="Current GPA" value={studentData?.academicInfo?.gpa} />
          <InfoItem 
            label="Credits Progress" 
            value={`${studentData?.academicInfo?.creditsCompleted || 0}/${studentData?.academicInfo?.creditsTotal || 120}`} 
          />
        </InfoSection>
      </div>

      {/* Skills Section */}
      <div className="skills-section">
        <InfoSection title="Technical Skills" icon="💻">
          <div className="skills-grid">
            {studentData?.skills?.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-level">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </InfoSection>
      </div>

      {/* Achievements Section */}
      <div className="achievements-section">
        <InfoSection title="Achievements & Awards" icon="🏆">
          <div className="achievements-grid">
            {studentData?.achievements?.map((achievement, index) => (
              <div key={achievement.id} className="achievement-item">
                <div className="achievement-badge">🏅</div>
                <div className="achievement-info">
                  <span className="achievement-name">{achievement.name}</span>
                  <span className="achievement-year">{achievement.year}</span>
                </div>
              </div>
            ))}
          </div>
        </InfoSection>
      </div>

      {/* Security Settings */}
      <div className="security-section">
        <InfoSection title="Security & Privacy" icon="🔒">
          <div className="security-actions">
            <SecurityButton 
              icon={Key}
              label="Change Password"
              onClick={() => console.log('Change Password')}
            />
            <SecurityButton 
              icon={Shield}
              label="Enable Two-Factor Authentication"
              onClick={() => console.log('Enable 2FA')}
            />
            <SecurityButton 
              icon={Smartphone}
              label="Manage Devices"
              onClick={() => console.log('Manage Devices')}
            />
          </div>
        </InfoSection>
      </div>

      {/* Save Button when editing */}
      {isEditing && (
        <div className="action-buttons">
          <button onClick={handleSaveProfile} className="save-button">
            Save Changes
          </button>
          <button onClick={() => setIsEditing(false)} className="cancel-button">
            Cancel
          </button>
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading your profile...</p>
      </div>
    );
  }
  
  return <ProfileView />;
};

export default StudentProfile;