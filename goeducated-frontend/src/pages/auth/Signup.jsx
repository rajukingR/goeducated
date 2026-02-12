
import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  sendOtpAsync,
  verifyOtpAsync,
  resendOtpAsync,
} from "../../store/app-home/registrationThunks";
import loginImg from "../../assets/img/others/login.png";

  
import { Layout } from "../../layouts/Layout";
import { Link } from "react-router-dom";
import { setError } from "../../store/app-home/registrationSlice";
import { useNavigate } from "react-router-dom";




export const Signup = () => {

  const [email, setEmail] = useState("");
  const [fullname, setFullname] = useState("");
  const [mobilenum, setMobilenum] = useState("");
  const [otp, setOtp] = useState(Array(6).fill(""));

  const [step, setStep] = useState("email");
  const [timer, setTimer] = useState(150); // 2 min 30 sec timer
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const error = useSelector((state) => state.register.error);
  const loading = useSelector((state) => state.register.loading);
  const resendloading = useSelector(
    (state) => state.register.resendloading
  );

const otpRefs = useRef([]);

  useEffect(() => {
    let interval;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const [moberror, setMobError] = useState("");

  const handleMobileNumberChange = (e) => {
    const value = e.target.value;

    // Allow only numeric input and restrict length to 10 digits
    if (/^\d{0,10}$/.test(value)) {
      setMobilenum(value);

      // Validate length
      if (value.length < 10 && value.length > 0) {
        setMobError("Mobile number must be 10 digits.");
      } else {
        setMobError(""); // Clear error if valid
      }
    }
  };

  const handleSendOtp = (event) => {
    event.preventDefault();

    if (moberror) {
      console.warn("Fix mobile number error before submitting.");

      // Scroll to the mobile number field
      const mobileField = document.getElementById("mobilenum");
      if (mobileField) {
        mobileField.scrollIntoView({ behavior: "smooth", block: "center" });
        mobileField.focus();
      }
      return;
    }

    dispatch(setError(null)); // Clear previous error

    dispatch(sendOtpAsync(email))
      .then((response) => {
        // Only proceed if the response is valid and does not contain an error
        if (response) {
          setStep("otp");
          setTimer(150); // Reset timer for OTP input
          // Use setTimeout to ensure OTP input is rendered before focusing
          setTimeout(() => {
            if (otpRefs.current[0]) {
              otpRefs.current[0].focus(); // Focus on first OTP input field
            }
          }, 100);
        }
      })
      .catch((err) => {
        // Check if the error is related to the user not existing
        const errorMessage = err.response?.data?.message || "Error sending OTP";
        console.error("Error sending OTP", errorMessage);
        dispatch(setError(errorMessage)); // Dispatch the error to update state
      });
  };

  const handleVerifyOtp = (event) => {
    event.preventDefault();
    dispatch(setError(null)); // Clear previous error
    const otpCode = otp.join("");
    dispatch(
      verifyOtpAsync(email, otpCode, {
        fullName: fullname,
        mobileNo: mobilenum,
        email: email,
        
      })
    )
      .then(() => {
        navigate("/"); // Navigate to admin page after successful verification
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
      otpRefs.current[5].focus(); // Focus on the last input field
    }
  };

  const handleOtpChange = (index, value) => {
    if (/^[0-9]$/.test(value) || value === "") {
      const updatedOtp = [...otp];
      updatedOtp[index] = value;
      setOtp(updatedOtp);
      if (value !== "" && index < otpRefs.current.length - 1) {
        otpRefs.current[index + 1].focus(); // Move to the next input field
      } else if (value === "" && index > 0) {
        otpRefs.current[index - 1].focus(); // Move to the previous input field
      }
    }
  };

  const handleResendOtp = () => {
    setTimer(150); // Reset timer to 2 minutes 30 seconds
    setOtp(Array(6).fill("")); // Reset OTP input fields
    otpRefs.current[0].focus(); // Focus on first OTP input field
    dispatch(resendOtpAsync(email))
      .then(() => {
        console.log("OTP Resent");
      })
      .catch((err) => {
        console.error("Error resending OTP", err);
      });
  };

  return (
    <Layout breadcrumbTitle={"Signup"} breadcrumbSubtitle={"Signup"}>
      <section>
        {/* <div className="td_height_120 td_height_lg_80" /> */}
        <div className="container">
          <div className="row td_gap_y_40">
            <div className="col-lg-6">
              <div className="td_form_card td_style_1 td_radius_10 td_gray_bg_5">
                <div className="td_form_card_in">
                  <h2 className="td_fs_36 td_mb_20">SIGN UP</h2>
                  <hr />
                  <div className="td_height_30 td_height_lg_30" />

                   {step === "email" ? (
                <form
                 
                  onSubmit={handleSendOtp}
                >

                  <input

                      value={fullname}
                      onChange={(e) => setFullname(e.target.value)}
                      name="fullname"
                      required
                    type="text"
                    className="td_form_field td_mb_30 td_medium td_white_bg"
                    placeholder="Full Name *"
                  />
                  <input
                    
                    className="td_form_field td_mb_30 td_medium td_white_bg"
                    placeholder="Mobile Number *"


                     type="tel"
                      value={mobilenum}
                      onChange={handleMobileNumberChange}
                      name="mobilenum"
                      id="mobilenum"

                    
                      required
                  />
                   {moberror && <p className="td_fs_12 td_mb_10">{moberror}</p>}
                  <input
                    className="td_form_field td_mb_30 td_medium td_white_bg"
                    placeholder="Email *"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      name="email"
                      required
                  />
                 
                  <div className="td_form_card_bottom td_mb_25">
                    <button
                      type="submit"
                         disabled={loading}
                      className="btn btn-style-1 radius-10 medium"
                    >

                     
                {loading ? (
                        <div>
                        <svg
                          aria-hidden="true"
                          role="status"
                          className="spinner-icon"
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
                        Sending OTP
                      </div>
                    ) : (
                      "Sign Up"
                    )}  
                  </button>
                     
                    {/* <p className="td_fs_20 mb-0 td_medium td_heading_color">
                      or sign up with
                    </p>
                    <div className="td_form_social td_fs_20">
                      <a href="#" className="td_center">
                        <i className="fa-brands fa-apple"></i>
                      </a>
                      <a href="#" className="td_center">
                        <i className="fa-brands fa-google"></i>
                      </a>
                      <a href="#" className="td_center">
                        <i className="fa-brands fa-facebook-f"></i>
                      </a>
                    </div> */}
                  </div>
                  <p className="td_form_card_text td_fs_20 td_medium td_heading_color mb-0">
                    Already Have an Account? <Link to="/signin">Sign in</Link>
                  </p>
 </form>
              ) : (
                <form
                  
                  onSubmit={handleVerifyOtp}
                >
                  <p className="td_fs_20 mb-0 td_medium td_heading_color">
                    {" "}
                    Verification OTP sent to your email
                  </p>
                
                 
                 
                    <div className="otp-container">
  {otp.map((digit, index) => (
    <input
      key={index}
      type="text"
      value={digit}
      onChange={(e) => handleOtpChange(index, e.target.value)}
      onPaste={index === 0 ? handleOtpPaste : null}
      ref={(el) => (otpRefs.current[index] = el)}
      className="custom-otp-input"
      maxLength="1"
      required
    />
  ))}
</div>
                
                
                  {error && <p className="text-red-500">{error}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                     className="btn btn-style-1 radius-10 medium"
                  >
                    {loading ? (
                      <>
                        <svg
                          aria-hidden="true"
                          role="status"
                          className="spinner-icon"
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
                        Verifying OTP
                      </>
                    ) : (
                      "Verify OTP"
                    )}
                  </button>
                </form>
              )}
              {step === "otp" && (
                <div>
                  {timer > 0 ? (
                    <p>
                      Resend OTP in {Math.floor(timer / 60)}:
                      {timer % 60 < 10 ? `0${timer % 60}` : timer % 60}
                    </p>
                  ) : (
                    <div
                      onClick={handleResendOtp}
                      disabled={resendloading} // Disable button while resending
                      className="grey-button"
                    >
                      {resendloading ? (
                        <>
                          <svg
                            aria-hidden="true"
                            role="status"
                            className="spinner-icon"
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
                          Resending OTP
                        </>
                      ) : (
                        "Resend OTP"
                      )}
                    </div>
                     )}
                </div>
              )}
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="td_sign_thumb">
                <img
                  src={loginImg}
                  alt="Login"
                  className="w-100 td_radius_10"
                />
              </div>
            </div>
          </div>
        </div>
        {/* <div className="td_height_120 td_height_lg_80" /> */}
      </section>
    </Layout>
  );
};
