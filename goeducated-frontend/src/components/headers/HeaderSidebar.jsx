import LogoDark from "../../assets/img/gologosidebar.png";

import logoBlack from "../../assets/img/logo_black.svg";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { Link } from "react-router-dom";
import { sendNewsletterSubmission } from "../../store/app-home/contactThunks";
import { resetContactState } from "../../store/app-home/contactSlice";
export const HeaderSidebar = ({ showSidebar, toggleSidebar }) => {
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
    <div className={`td_side_header ${showSidebar && "active"}`}>
      <button className="td_close" onClick={toggleSidebar} />

      <div className="td_side_header_overlay" onClick={toggleSidebar} />

      <div className="td_side_header_in">
        <div className="td_side_header_shape" />
        <Link className="td_site_branding" href="index.html">
          <img src={LogoDark} alt="Logo" />
        </Link>

        <div className="td_side_header_box">
          <h2 className="td_side_header_heading">
            Do you have a project in your <br />
            mind? Keep connect us.
          </h2>
        </div>
        <div className="td_side_header_box">
          <h3 className="td_side_header_title td_heading_color">Contact Us</h3>
          <ul className="td_side_header_contact_info td_mp_0">
            <li>
              <i className="fa-solid fa-phone"></i>
              <span>
                <a href="tel:+918045116066">+91 8045116066</a>
              </span>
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
              <i className="fa-solid fa-location-dot"></i>
              <span>
                No. 7, 1st Floor, 2nd Cross Road,
                <br /> Vasanth Nagar, Bengaluru – 560052, Karnataka, India.
              </span>
            </li>
          </ul>
        </div>
        <div className="td_side_header_box">
          <h3 className="td_side_header_title td_heading_color">Subscribe</h3>
          <div className="td_newsletter td_style_1">
            <form className="td_newsletter_form" onSubmit={handleSubmit}>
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
        </div>
        <div className="td_side_header_box">
          <h3 className="td_side_header_title td_heading_color">Follow Us</h3>
          <div className="td_social_btns td_style_1 td_heading_color">
            <a
              href="https://www.facebook.com/share/1Er4MQsis5/"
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

            <a href="https://www.youtube.com/@goeducated"
            target="_blank" className="td_center">
              <i className="fa-brands fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
