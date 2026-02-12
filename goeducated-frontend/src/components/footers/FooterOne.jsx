import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Link } from "react-router-dom";
import { sendNewsletterSubmission } from "../../store/app-home/contactThunks";
import { resetContactState } from "../../store/app-home/contactSlice";
// import footerLogo from "../../assets/img/footer_logo.svg";
import footerLogo from "../../assets/img/gologo-dark.png";

export const FooterOne = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, success, error } = useSelector(
    (state) => state.contact.newsletter
  );
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null); // Reset previous messages

    if (email.trim() !== "") {
      const resultAction = await dispatch(sendNewsletterSubmission({ email }));

      if (sendNewsletterSubmission.fulfilled.match(resultAction)) {
        if (resultAction.payload.success) {
          setMessage({
            type: "success",
            text: resultAction.payload.message,
          });
          setEmail("");
        } else {
          setMessage({
            type: "error",
            text: resultAction.payload.message,
          });
        }
      } else {
        setMessage({
          type: "error",
          text: resultAction.payload || "Something went wrong!",
        });
      }
    }
  };

  useEffect(() => {
    if (success || error) {
      setTimeout(() => {
        dispatch(resetContactState());
      }, 3000);
    }
  }, [success, error, dispatch]);
  return (
    <footer className="td_footer td_style_1">
      <div className="container">
        <div className="td_footer_row">
          <div className="td_footer_col">
            <div className="td_footer_widget">
              <div className="td_footer_text_widget td_fs_18">
                <img src={footerLogo} alt="Logo" />
                <p>
                  Empowering learners with personalized coaching and real-world
                  skills to bridge the gap between academics and careers.
                </p>
              </div>
              <ul className="td_footer_address_widget td_medium td_mp_0">
                <li>
                  <i className="fa-solid fa-phone-volume"></i>
                  <a href="tel:+918045116066">+91 8045116066</a>
                </li>
                <li>
                  <i className="fa-solid fa-envelope"></i>
                  <span>
                    <a href="mailto:reachus@goeducated.com">
                      reachus@goeducated.com
                    </a>
                  </span>
                </li>
                <li>
                  <i className="fa-solid fa-location-dot"></i> No. 7, 1st Floor,
                  2nd Cross Road,
                  <br /> Vasanth Nagar, Bengaluru – 560052, Karnataka, India.
                </li>
              </ul>
            </div>
          </div>
          <div className="td_footer_col">
            <div className="td_footer_widget">
              <h2 className="td_footer_widget_title td_fs_32 td_white_color td_medium td_mb_30">
                Navigate
              </h2>
              <ul className="td_footer_widget_menu">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>

                <li>
                  <Link to="/privacy-policy">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/refund-policy">Refund Policy</Link>
                </li>
                <li>
                  <Link to="/shipping-policy">Shipping Policy</Link>
                </li>
                <li>
                  <Link to="/terms-&-conditions">Terms & Conditions</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="td_footer_col">
            <div className="td_footer_widget">
              <h2 className="td_footer_widget_title td_fs_32 td_white_color td_medium td_mb_30">
                Courses
              </h2>
              <ul className="td_footer_widget_menu">
                <li>
                  <Link to="/courses-by-category-g/counselling">
                    Counselling
                  </Link>
                </li>

                <li>
                  <Link to="/courses-by-category-g/foundation">Foundation</Link>
                </li>
                <li>
                  <Link to="/courses-by-category-g/competitive">
                    Competitive
                  </Link>
                </li>
                <li>
                  <Link to="/courses-by-category-g/certification">
                    Certification
                  </Link>
                </li>
                <li>
                  <Link to="/courses-by-category-g/diploma">Diploma</Link>
                </li>
                <li>
                  <Link to="/courses-by-category-g/post-graduation-diploma">
                    Post Graduation Diploma
                  </Link>
                </li>

                <li>
                  <Link to="/courses-by-category-g/graduate">Graduate</Link>
                </li>
                <li>
                  <Link to="/courses-by-category-g/post-graduate">Post Graduate</Link>
                </li>

                <li>
                  <Link to="/courses-by-category-g/sa">Study Abroad</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="td_footer_col">
            <div className="td_footer_widget">
              <h2 className="td_footer_widget_title td_fs_32 td_white_color td_medium td_mb_30">
                Subscribe Now
              </h2>
              <div className="td_newsletter td_style_1">
                <p className="td_mb_20 td_opacity_7">
                  Sign up and receive the latest news & updates
                </p>
                <form onSubmit={handleSubmit} className="td_newsletter_form">
                  <input
                    type="email"
                    className="td_newsletter_input"
                    placeholder="Email address"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button
                    type="submit"
                    className="td_btn td_style_1 td_radius_30 td_medium"
                    disabled={loading}
                  >
                    <span className="td_btn_in td_white_color td_accent_bg">
                      <span>
                        {" "}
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
                            Submitting...
                          </>
                        ) : (
                          "Subscribe"
                        )}
                      </span>
                    </span>
                  </button>
                </form>
                {message && (
                  <div
                    className={`message-box ${
                      message.type === "success" ? "success" : "error"
                    }`}
                  >
                    {message.text}
                  </div>
                )}
              </div>
              <div className="td_footer_social_btns td_fs_20">
                <a
                  href="https://www.facebook.com/profile.php?id=61580134356303"
                  target="_blank"
                  className="td_center"
                >
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
                <a
                  href="https://www.instagram.com/go.educated/"
                  target="_blank"
                  className="td_center"
                >
                  <i className="fa-brands fa-instagram"></i>
                </a>

                <a
                  href="https://www.youtube.com/@GoEducatedSocial"
                  target="_blank"
                  className="td_center"
                >
                  <i className="fa-brands fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>
          
        </div>
        
      </div>
      <div class="footer_container"><p class=" mb-5">A unit of SPPS Flyhigh Edutech Pvt Ltd</p></div>
      <div className="td_footer_bottom td_fs_18">
        <div className="container">
          <div className="td_footer_bottom_in">
            <p className="td_copyright mb-0">
              Copyright © Go Educated 2025 | All Right Reserved
            </p>
            <p className="td_copyright mb-0">
              Site developed & maintained by{" "}
              <a
                href="https://genesis.in.net/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span style={{ fontWeight: "bold", color: "#890c25" }}>
                  Genesis
                </span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
