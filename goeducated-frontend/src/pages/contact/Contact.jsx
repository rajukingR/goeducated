import React from "react";
import { useState } from "react";
import { Layout } from "../../layouts/Layout";

import contactImg from "../../assets/img/others/contact.png";
import { sendContactForm } from "../../store/app-home/contactThunks";
import { useDispatch, useSelector } from "react-redux";

export const Contact = () => {
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector(
    (state) => state.contact.contact
  );
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobileNo: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    const resultAction = await dispatch(sendContactForm(form));

    if (sendContactForm.fulfilled.match(resultAction)) {
      if (resultAction.payload.success) {
        setMessage({
          type: "success",
          text: "Your message has been sent successfully!",
        });
        setForm({
          name: "",
          email: "",
          mobileNo: "",
          subject: "",
          message: "",
        });
      } else {
        setMessage({
          type: "error",
          text: "Failed to send your message. Please try again.",
        });
      }
    } else {
      setMessage({
        type: "error",
        text: resultAction.payload || "Something went wrong!",
      });
    }
  };
  return (
    <Layout breadcrumbTitle={"Contact"} breadcrumbSubtitle={"Contact"}>
      <section>
        <div className="td_height_120 td_height_lg_80" />
        <div className="container">
          <div className="row">
            <div className="col-xxl-10 offset-xxl-1">
              <div className="row align-items-center td_gap_y_40">
                <div className="col-lg-7">
                  <div className="td_form_card td_style_1 td_radius_10 td_gray_bg_5">
                    <div className="td_form_card_in">
                      <h2 className="td_fs_36 td_mb_20">Contact Us</h2>
                      <hr />
                      <div className="td_height_30 td_height_lg_30" />
                     
                      <form onSubmit={handleSubmit}>
                        <input
                          name="name"
                          onChange={handleChange}
                          required
                          value={form.name}
                          id="name"
                          type="text"
                          className="td_form_field td_mb_30 td_medium td_white_bg"
                          placeholder="Full Name *"
                        />

                        <input
                          name="email"
                          onChange={handleChange}
                          required
                          value={form.email}
                          id="email"
                          type="email"
                          className="td_form_field td_mb_30 td_medium td_white_bg"
                          placeholder="Email *"
                        />
                        <input
                          name="mobileNo"
                          onChange={handleChange}
                          required
                          value={form.mobileNo}
                          id="mobileNo"
                          type="text"
                          className="td_form_field td_mb_30 td_medium td_white_bg"
                          placeholder="Mobile Number *"
                        />
                        <input
                          name="subject"
                          onChange={handleChange}
                          required
                          value={form.subject}
                          id="subject"
                          type="text"
                          className="td_form_field td_mb_30 td_medium td_white_bg"
                          placeholder="Subject *"
                        />

                        <textarea
                          rows="3"
                          name="message"
                          onChange={handleChange}
                          required
                          value={form.message}
                          id="message"
                          className="td_form_field td_mb_30 td_medium td_white_bg"
                          placeholder="Message *"
                        ></textarea>

                        <div className="form-card-bottom mb-25">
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
                                Sending...
                              </>
                            ) : (
                              "Send Message"
                            )}
                          </button>
                        </div>

                        {message && (
                          <div
                            className={`message-box ${
                              message.type === "success" ? "success" : "error"
                            }`}
                          >
                            {message.text}
                          </div>
                        )}
                      </form>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 offset-xl-1 col-lg-5">
                  <img
                    src={contactImg}
                    alt="Contact"
                    className="w-100 custom_bottom_p"
                  />
                  <div className="td_contact_info">
                    <div className="td_section_heading td_style_2 td_mb_20">
                      <h2 className="td_contact_info_title td_fs_36 mb-0">
                        Our Office Address
                      </h2>
                    </div>
                    <div className="td_mb_40">
                      <p className="td_fs_18 td_heading_color td_medium td_mb_10">
                        No. 7, 1st Floor, 2nd Cross Road,
                        <br /> Vasanth Nagar, Bengaluru – 560052, Karnataka,
                        India.{" "}
                      </p>
                      <p className="td_fs_18 td_heading_color td_medium td_mb_10 td_opacity_7">
                        <a href="tel:+918045116066">+91 8045116066</a>
                      </p>
                      <p className="td_fs_18 td_heading_color td_medium mb-0 td_opacity_7">
                        <a href="mailto:reachus@goeducated.com">
                          reachus@goeducated.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="td_height_120 td_height_lg_80" />
        <div className="td_map">
          <iframe
            id="map"
            title="Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.6750775910978!2d77.58776067373222!3d12.992621914419814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16417efd8471%3A0x240b863bf03badee!2s7%2C%202nd%20Cross%20Rd%2C%20Vasanth%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560051!5e0!3m2!1sen!2sin!4v1747638097887!5m2!1sen!2sin"
          ></iframe>
        </div>
      </section>
    </Layout>
  );
};
