import React, { useEffect, useRef } from "react";
import { useState } from "react";

import { useCourse } from "../../context/CourseContext";
import { sendEnquireForm } from "../../store/app-home/contactThunks";
import { useDispatch, useSelector } from "react-redux";

export const EnquiryModal = ({ isOpen, toggle }) => {
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector(
    (state) => state.contact.contact
  );

  const { courseName } = useCourse();

  // Set course name from context when modal opens
  useEffect(() => {
    if (isOpen && courseName) {
      setForm((prevForm) => ({
        ...prevForm,
        courseOfInterest: courseName,
      }));
    }
  }, [isOpen, courseName]);


  const [message, setMessage] = useState(null);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobileNo: "",
    courseOfInterest: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    const resultAction = await dispatch(sendEnquireForm(form));

    if (sendEnquireForm.fulfilled.match(resultAction)) {
      if (resultAction.payload.success) {
        setMessage({
          type: "success",
          text: "Your message has been sent successfully!",
        });
        setForm({
          fullName: "",
          email: "",
          mobileNo: "",
          courseOfInterest: "",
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


  if (!isOpen) return null;

  return (
    <div className="enquire-modal-overlay">

      <div className="enquire-modal" ref={modalRef}>

        <button className="enquire-modal-close" onClick={toggle}>
          ✕
        </button>
        <h2 className="enquire-modal-title">Enquiry Form</h2>
        <form onSubmit={handleSubmit}>
          <div className="enquire-grid">
            <div className="enquire-field">
              <label>Full Name *</label>
              <input
                name="fullName"
                onChange={handleChange}
                required
                value={form.fullName}
                id="fullName"
                type="text"
              />
            </div>
            <div className="enquire-field">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                required
                value={form.email}
                id="email"

              />
            </div>
            <div className="enquire-field">
              <label>Mobile Number *</label>
              <input
                type="tel"
                maxLength="15"
                name="mobileNo"
                onChange={handleChange}
                required
                value={form.mobileNo}
                id="mobileNo"
              />
            </div>
            <div className="enquire-field">
              <label>Course of Interest *</label>
              <input
                type="text"
                name="courseOfInterest"
                value={form.courseOfInterest}
                readOnly
                id="courseOfInterest"
                disabled
              />
            </div>
          </div>

          <label>Message</label>

          <textarea
            rows="3"
            name="message"
            onChange={handleChange}
            required
            value={form.message}
            id="message"
          ></textarea>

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
        </form>

        {message && (
          <div
            className={`message-box ${message.type === "success" ? "success" : "error"
              }`}
          >
            {message.text}
          </div>
        )}
      </div>
    </div>
  );
};
