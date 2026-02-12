import React from "react";
import "./SigninModal.css";

export const StudentRegisterModal = ({ isOpen, toggle }) => {
  if (!isOpen) return null;

  return (
    <div className="signin-modal-overlay" onClick={toggle}>
      <div
        className="student-register-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="signin-modal-close" onClick={toggle}>✕</button>
        <h2 className="student-register-modal-title">Student Registration</h2>
        
        <div className="student-register-content">
          {/* Left Side - Form Fields */}

          <div className="student-register-right">
            <div className="student-register-info">
              <h2 className="student-register-main-title">
                Students Registrations
              </h2>
              <h3 className="student-register-subtitle">
                Fields with * are required
              </h3>
              <p className="student-register-description">
                Far far away, behind the word mountains, far from the
                Consonantia, there live the blind texts. Separated they
                marks grove right at the coast of the Semantics a large
                language ocean
              </p>
            </div>
          </div>
          
          <div className="student-register-left">
            <div className="student-register-form">
              <h3 className="student-register-section-title">Credentials</h3>
              
              <div className="student-form-grid">
                <div className="student-form-field">
                  <label className="student-form-label">
                    First Name *
                  </label>
                  <input
                    type="text"
                    className="student-form-input"
                  />
                </div>

                <div className="student-form-field">
                  <label className="student-form-label">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    className="student-form-input"
                  />
                </div>

                <div className="student-form-field">
                  <label className="student-form-label">
                    User Name *
                  </label>
                  <input
                    type="text"
                    className="student-form-input"
                  />
                </div>

                <div className="student-form-field">
                  <label className="student-form-label">
                    Courses Name *
                  </label>
                  <input
                    type="text"
                    className="student-form-input"
                  />
                </div>

                <div className="student-form-field">
                  <label className="student-form-label">
                    Email Address *
                  </label>
                  <input
                    type="text"
                    className="student-form-input"
                  />
                </div>

                <div className="student-form-field">
                  <label className="student-form-label">
                    Password *
                  </label>
                  <input
                    type="password"
                    className="student-form-input"
                  />
                </div>

                <div className="student-form-field">
                  <label className="student-form-label">
                    Confirm Password *
                  </label>
                  <input
                    type="password"
                    className="student-form-input"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="student-register-btn"
              >
                <span className="student-btn-content">
                  <span>Create Account</span>
                  <svg
                    width="19"
                    height="20"
                    viewBox="0 0 19 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M15.1575 4.34302L3.84375 15.6567"
                      stroke="currentColor"
                    />
                    <path
                      d="M15.157 11.4142C15.157 11.4142 16.0887 5.2748 15.157 4.34311C14.2253 3.41142 8.08594 4.34314 8.08594 4.34314"
                      stroke="currentColor"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          {/* Right Side - Information */}
          
        </div>
      </div>
    </div>
  );
};