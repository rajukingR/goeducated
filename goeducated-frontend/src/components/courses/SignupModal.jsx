// src/components/courses/SignupModal.jsx
import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  sendOtpAsync,
  verifyOtpAsync,
  resendOtpAsync,
} from "../../store/app-home/registrationThunks";
import { setError } from "../../store/app-home/registrationSlice";
import { Link } from "react-router-dom";
import "./SigninModal.css";

export const SignupModal = ({ isOpen, toggle, openSignin }) => {
  const [email, setEmail] = useState("");
  const [fullname, setFullname] = useState("");
  const [mobilenum, setMobilenum] = useState("");
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [step, setStep] = useState("email");
  const [timer, setTimer] = useState(150);
  const [moberror, setMobError] = useState("");

  const dispatch = useDispatch();
  const error = useSelector((state) => state.register.error);
  const loading = useSelector((state) => state.register.loading);
  const resendloading = useSelector((state) => state.register.resendloading);
  const otpRefs = useRef([]);
  const modalRef = useRef(null); // ✅ Ref for modal container


  // ✅ Detect clicks outside modal
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        toggle();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen, toggle]);


  // Timer effect
  useEffect(() => {
    let interval;
    if (timer > 0 && step === "otp") {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer, step]);

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setEmail("");
      setFullname("");
      setMobilenum("");
      setOtp(Array(6).fill(""));
      setStep("email");
      setTimer(150);
      setMobError("");
      dispatch(setError(null));
    }
  }, [isOpen, dispatch]);

  // Lock scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleMobileNumberChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,10}$/.test(value)) {
      setMobilenum(value);
      if (value.length < 10 && value.length > 0) {
        setMobError("Mobile number must be 10 digits.");
      } else {
        setMobError("");
      }
    }
  };

  const handleSendOtp = (event) => {
    event.preventDefault();

    if (moberror) {
      const mobileField = document.getElementById("signup-mobilenum");
      if (mobileField) {
        mobileField.scrollIntoView({ behavior: "smooth", block: "center" });
        mobileField.focus();
      }
      return;
    }

    dispatch(setError(null));
    dispatch(sendOtpAsync(email))
      .then((response) => {
        if (response) {
          setStep("otp");
          setTimer(150);
          setTimeout(() => {
            if (otpRefs.current[0]) {
              otpRefs.current[0].focus();
            }
          }, 100);
        }
      })
      .catch((err) => {
        const errorMessage = err.response?.data?.message || "Error sending OTP";
        dispatch(setError(errorMessage));
      });
  };

  const handleVerifyOtp = (event) => {
    event.preventDefault();
    dispatch(setError(null));
    const otpCode = otp.join("");
    dispatch(
      verifyOtpAsync(email, otpCode, {
        fullName: fullname,
        mobileNo: mobilenum,
        email: email,
        roleName: "Student",
      })
    )
      .then(() => {
        toggle(); // Close modal on success
      })
      .catch((err) => {
        console.error("Error verifying OTP", err);
      });
  };

  const handleOtpPaste = (event) => {
    const pasteData = event.clipboardData.getData("text").slice(0, 6);
    if (/^\d{6}$/.test(pasteData)) {
      const updatedOtp = pasteData.split("");
      setOtp(updatedOtp);
      otpRefs.current[5].focus();
    }
  };

  const handleOtpChange = (index, value) => {
    if (/^[0-9]$/.test(value) || value === "") {
      const updatedOtp = [...otp];
      updatedOtp[index] = value;
      setOtp(updatedOtp);
      if (value !== "" && index < otpRefs.current.length - 1) {
        otpRefs.current[index + 1].focus();
      } else if (value === "" && index > 0) {
        otpRefs.current[index - 1].focus();
      }
    }
  };

  const handleResendOtp = () => {
    setTimer(150);
    setOtp(Array(6).fill(""));
    if (otpRefs.current[0]) {
      otpRefs.current[0].focus();
    }
    dispatch(resendOtpAsync(email))
      .then(() => {
        console.log("OTP Resent");
      })
      .catch((err) => {
        console.error("Error resending OTP", err);
      });
  };

  if (!isOpen) return null;

  return (
    <div className="auth-modal-overlay">
      <div className="auth-modal" ref={modalRef}>
        <button className="auth-modal-close" onClick={toggle}>
          ✕
        </button>
        <h2 className="auth-modal-title">Sign Up</h2>

        {step === "email" ? (
          <form onSubmit={handleSendOtp}>
            <div className="auth-form-grid">
              <div className="auth-form-field">
                <label>Full Name *</label>
                <input
                  type="text"
                  className="signin-input"
                  placeholder="Enter your full name"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  name="fullname"
                  required
                />
              </div>

              <div className="auth-form-field">
                <label>Mobile Number *</label>
                <input
                  type="tel"
                  className="signin-input"
                  placeholder="Enter your mobile number"
                  value={mobilenum}
                  onChange={handleMobileNumberChange}
                  name="mobilenum"
                  id="signup-mobilenum"
                  required
                />
                {moberror && <p className="auth-form-error">{moberror}</p>}
              </div>

              <div className="auth-form-field">
                <label>Email Address *</label>
                <input
                  type="email"
                  className="signin-input"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  name="email"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="auth-message-box error">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="auth-submit-btn"
            >
              {loading ? (
                <>
                  <svg
                    aria-hidden="true"
                    role="status"
                    className="auth-spinner-icon"
                    viewBox="0 0 100 101"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                      fill="#E5E7EB"
                    />
                    <path
                      d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                      fill="currentColor"
                    />
                  </svg>
                  Sending OTP...
                </>
              ) : (
                "Sign Up"
              )}
            </button>

            <p className="auth-form-footer">
              Already have an account?{" "}
              <span
                onClick={() => {
                  toggle();
                  openSignin();
                }}
                className="auth-link"
                style={{ cursor: 'pointer', color: '#890c25', textDecoration: 'underline' }}
              >
                Sign in
              </span>
            </p>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <div className="auth-otp-section">
              <p className="auth-otp-info">
                Verification OTP sent to your email
              </p>

              <div className="auth-otp-container">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onPaste={index === 0 ? handleOtpPaste : null}
                    ref={(el) => (otpRefs.current[index] = el)}
                    className="auth-otp-input"
                    maxLength="1"
                    required
                  />
                ))}
              </div>

              {error && (
                <div className="auth-message-box error">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="auth-submit-btn"
              >
                {loading ? (
                  <>
                    <svg
                      aria-hidden="true"
                      role="status"
                      className="auth-spinner-icon"
                      viewBox="0 0 100 101"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                        fill="#E5E7EB"
                      />
                      <path
                        d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                        fill="currentColor"
                      />
                    </svg>
                    Verifying OTP...
                  </>
                ) : (
                  "Verify OTP"
                )}
              </button>

              <div className="auth-resend-section">
                {timer > 0 ? (
                  <p className="auth-timer">
                    Resend OTP in {Math.floor(timer / 60)}:
                    {timer % 60 < 10 ? `0${timer % 60}` : timer % 60}
                  </p>
                ) : (
                  <button
                    onClick={handleResendOtp}
                    disabled={resendloading}
                    className="auth-resend-btn"
                  >
                    {resendloading ? (
                      <>
                        <svg
                          aria-hidden="true"
                          role="status"
                          className="auth-spinner-icon"
                          viewBox="0 0 100 101"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                            fill="#E5E7EB"
                          />
                          <path
                            d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                            fill="currentColor"
                          />
                        </svg>
                        Resending OTP...
                      </>
                    ) : (
                      "Resend OTP"
                    )}
                  </button>
                )}
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};