import React, { useEffect, useRef } from "react";
import { useState } from "react";

import { useCourse } from "../../context/CourseContext";
import { sendEnrollmentForm } from "../../store/app-home/enrollmentThunks"; // Updated thunk
import { useDispatch, useSelector } from "react-redux";

export const EnrollmentModal = ({ isOpen, toggle }) => {
    const dispatch = useDispatch();
    const { loading, success, error } = useSelector(
        (state) => state.enrollment.enrollment
    );

    const { isAuthenticated, user } = useSelector((state) => state.register);
    const userLoginId = user?._id || null;

    const { courseName, coursePrice } = useCourse();

    useEffect(() => {
        if (isOpen && courseName) {
            setForm((prevForm) => ({
                ...prevForm,
                selectedCourse: courseName,
                feeAmount: coursePrice || ""
            }));
        }
    }, [isOpen, courseName, coursePrice]);

    const [message, setMessage] = useState(null);
    const [form, setForm] = useState({
        fullName: "",
        dateOfBirth: "",
        gender: "",
        address: "",
        city: "",
        state: "",
        pincode: "",

        parentName: "",
        parentEmail: "",
        parentMobile: "",
        parentOccupation: "",

        previousEducation: "",
        institutionName: "",
        yearOfPassing: "",

        selectedCourse: "",
        preferredBatch: "",

        paymentPlan: "one-time",
        feeAmount: "",

        photo: null,
        idProof: null,
        educationalCertificates: null,
    });

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;

        if (type === 'file') {
            setForm({ ...form, [name]: files[0] });
        } else {
            setForm({ ...form, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);

        const formData = new FormData();

        // Append form fields
        Object.keys(form).forEach((key) => {
            if (form[key] !== null) {
                formData.append(key, form[key]);
            }
        });

        // Append logged-in user ID
        if (userLoginId) {
            formData.append("userId", userLoginId);
        }

        const resultAction = await dispatch(sendEnrollmentForm(formData));

        if (sendEnrollmentForm.fulfilled.match(resultAction)) {
            if (resultAction.payload?.enrollment) {
                setMessage({
                    type: "success",
                    text: resultAction.payload.message || "Enrollment form submitted successfully!",
                });

                // Reset form
                setForm({
                    fullName: "",
                    dateOfBirth: "",
                    gender: "",
                    address: "",
                    city: "",
                    state: "",
                    pincode: "",
                    parentName: "",
                    parentEmail: "",
                    parentMobile: "",
                    parentOccupation: "",
                    previousEducation: "",
                    institutionName: "",
                    yearOfPassing: "",
                    selectedCourse: "",
                    preferredBatch: "",
                    paymentPlan: "one-time",
                    feeAmount: "",
                    photo: null,
                    idProof: null,
                    educationalCertificates: null,
                });

                // Automatically close the modal after 3 seconds
                setTimeout(() => {
                    toggle(); // closes the modal
                    setMessage(null); // reset message
                }, 3000);
            } else {
                setMessage({
                    type: "error",
                    text: "Failed to submit enrollment form. Please try again.",
                });
            }
        } else {
            setMessage({
                type: "error",
                text: resultAction.payload || "Something went wrong!",
            });
        }
    };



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

    const modalRef = useRef(null);

    // Detect clicks outside modal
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
        <div className="enrollment-modal-overlay">
            <div className="enrollment-modal" ref={modalRef}>
                <button className="enrollment-modal-close" onClick={toggle}>
                    ✕
                </button>
                <h2 className="enrollment-modal-title">Enrollment Form</h2>

                <form onSubmit={handleSubmit}>
                    {/* Student Personal Details */}
                    <div className="form-section">
                        <h3>Student Personal Details</h3>
                        <div className="enquire-grid">
                            <div className="enquire-field">
                                <label>Full Name *</label>
                                <input
                                    name="fullName"
                                    onChange={handleChange}
                                    required
                                    value={form.fullName}
                                    type="text"
                                />
                            </div>

                            <div className="enquire-field">
                                <label>Date of Birth *</label>
                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    onChange={handleChange}
                                    required
                                    value={form.dateOfBirth}
                                />
                            </div>

                            <div className="enquire-field">
                                <label>Gender *</label>
                                <select
                                    name="gender"
                                    onChange={handleChange}
                                    required
                                    value={form.gender}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="enquire-field">
                            <label>Address *</label>
                            <textarea
                                rows="2"
                                name="address"
                                onChange={handleChange}
                                required
                                value={form.address}
                                placeholder="Full address"
                            ></textarea>
                        </div>

                        <div className="enquire-grid">
                            <div className="enquire-field">
                                <label>City *</label>
                                <input
                                    type="text"
                                    name="city"
                                    onChange={handleChange}
                                    required
                                    value={form.city}
                                />
                            </div>

                            <div className="enquire-field">
                                <label>State *</label>
                                <input
                                    type="text"
                                    name="state"
                                    onChange={handleChange}
                                    required
                                    value={form.state}
                                />
                            </div>

                            <div className="enquire-field">
                                <label>Pincode *</label>
                                <input
                                    type="text"
                                    name="pincode"
                                    onChange={handleChange}
                                    required
                                    value={form.pincode}
                                    maxLength="6"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Parent/Guardian Details */}
                    <div className="form-section">
                        <h3>Parent/Guardian Details</h3>
                        <div className="enquire-grid">
                            <div className="enquire-field">
                                <label>Parent/Guardian Name *</label>
                                <input
                                    type="text"
                                    name="parentName"
                                    onChange={handleChange}
                                    required
                                    value={form.parentName}
                                />
                            </div>

                            <div className="enquire-field">
                                <label>Parent Email</label>
                                <input
                                    type="email"
                                    name="parentEmail"
                                    onChange={handleChange}

                                    value={form.parentEmail}
                                />
                            </div>

                            <div className="enquire-field">
                                <label>Parent Mobile Number *</label>
                                <input
                                    type="tel"
                                    name="parentMobile"
                                    onChange={handleChange}
                                    required
                                    value={form.parentMobile}
                                    maxLength="15"
                                />
                            </div>

                            <div className="enquire-field">
                                <label>Parent Occupation</label>
                                <input
                                    type="text"
                                    name="parentOccupation"
                                    onChange={handleChange}
                                    value={form.parentOccupation}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Educational Details */}
                    <div className="form-section">
                        <h3>Educational Details</h3>
                        <div className="enquire-grid">
                            <div className="enquire-field">
                                <label>Previous Education *</label>
                                <select
                                    name="previousEducation"
                                    onChange={handleChange}
                                    required
                                    value={form.previousEducation}
                                >
                                    <option value="">Select Education</option>
                                    <option value="10th">10th Grade</option>
                                    <option value="12th">12th Grade</option>
                                    <option value="diploma">Diploma</option>
                                    <option value="graduate">Graduate</option>
                                    <option value="post-graduate">Post Graduate</option>
                                </select>
                            </div>

                            <div className="enquire-field">
                                <label>Institution Name *</label>
                                <input
                                    type="text"
                                    name="institutionName"
                                    onChange={handleChange}
                                    required
                                    value={form.institutionName}
                                />
                            </div>

                            <div className="enquire-field">
                                <label>Year of Passing *</label>
                                <input
                                    type="number"
                                    name="yearOfPassing"
                                    onChange={handleChange}
                                    required
                                    value={form.yearOfPassing}
                                    min="1900"
                                    max="2030"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Course Selection */}
                    <div className="form-section">
                        <h3>Course Selection</h3>
                        <div className="enquire-grid">
                            <div className="enquire-field">
                                <label>Selected Course *</label>
                                <input
                                    type="text"
                                    name="selectedCourse"
                                    value={form.selectedCourse}
                                    readOnly
                                    disabled
                                />
                            </div>

                            <div className="enquire-field">
                                <label>Preferred Batch *</label>
                                <select
                                    name="preferredBatch"
                                    onChange={handleChange}
                                    required
                                    value={form.preferredBatch}
                                >
                                    <option value="">Select Batch</option>
                                    <option value="morning">Morning (9 AM - 12 PM)</option>
                                    <option value="afternoon">Afternoon (1 PM - 4 PM)</option>
                                    <option value="evening">Evening (5 PM - 8 PM)</option>
                                    <option value="weekend">Weekend Batch</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Payment Details */}
                    <div className="form-section">
                        <h3>Payment Details</h3>
                        <div className="enquire-grid">
                            <div className="enquire-field">
                                <label>Payment Plan *</label>
                                <select
                                    name="paymentPlan"
                                    onChange={handleChange}
                                    required
                                    value={form.paymentPlan}
                                >
                                    <option value="one-time">One-time Payment</option>
                                    <option value="installment">Installment</option>
                                </select>
                            </div>

                            <div className="enquire-field">
                                <label>Fee Amount (₹) *</label>
                                <input
                                    type="number"
                                    name="feeAmount"
                                    onChange={handleChange}
                                    required
                                    value={form.feeAmount}
                                    placeholder="Enter course fee"
                                    disabled
                                />
                            </div>
                        </div>
                    </div>

                    {/* Document Uploads */}
                    <div className="form-section">
                        <h3>Required Documents</h3>
                        <div className="enquire-grid">
                            <div className="enquire-field">
                                <label>Passport Size Photo</label>
                                <input
                                    type="file"
                                    name="photo"
                                    onChange={handleChange}

                                    accept="image/*"
                                />
                            </div>

                            <div className="enquire-field">
                                <label>ID Proof *</label>
                                <input
                                    type="file"
                                    name="idProof"
                                    onChange={handleChange}
                                    required
                                    accept=".pdf,.jpg,.jpeg,.png"
                                />
                            </div>

                            <div className="enquire-field">
                                <label>Educational Certificates *</label>
                                <input
                                    type="file"
                                    name="educationalCertificates"
                                    onChange={handleChange}
                                    required
                                    accept=".pdf,.jpg,.jpeg,.png"
                                />
                            </div>
                        </div>
                    </div>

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
                                Submitting...
                            </>
                        ) : (
                            "Submit Enrollment"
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