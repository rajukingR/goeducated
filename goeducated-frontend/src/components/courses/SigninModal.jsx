// src/components/courses/SigninModal.jsx
import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signinAsync } from "../../store/app-home/registrationThunks";
import { useNavigate, Link } from "react-router-dom";
import "./SigninModal.css";

export const SigninModal = ({ isOpen, toggle, openSignup }) => {
  const [email, setEmail] = useState("");
  const modalRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.register);

  const handleSignin = async (e) => {
    e.preventDefault();
    if (!email) return;

    const result = await dispatch(signinAsync(email));
    if (result.success) {
      toggle();
      navigate("/");
    }
  };

  useEffect(() => {
    if (isOpen) setEmail("");
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ✅ Handle click outside the modal
  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      toggle(); // Close when clicked outside
    }
  };

  if (!isOpen) return null;

  return (
    <div className="signin-modal-overlay" onClick={handleOverlayClick}>
      <div ref={modalRef} className="signin-modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="signin-modal-close" onClick={toggle}>
          ✕
        </button>
        <h2 className="signin-modal-title">Sign In</h2>

        <form onSubmit={handleSignin} className="signin-form">
          <div className="signin-input-group">
            <label htmlFor="email" className="signin-label">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="signin-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email address"
            />
          </div>

          {error && <div className="signin-error-message">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="signin-button"
          >
            {loading ? (
              <>
                <span className="signin-spinner"></span> Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </button>

          <p className="signin-footer-text">
            Don't have an account?{" "}
            <span
              onClick={() => {
                toggle();
                openSignup();
              }}
              className="signin-link"
              style={{ cursor: 'pointer', color: '#890c25', textDecoration: 'underline' }}
            >
              Sign up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};
