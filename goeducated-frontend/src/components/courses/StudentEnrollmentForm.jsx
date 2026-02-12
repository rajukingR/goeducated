// import React, { useEffect, useRef } from "react";
// import { useState } from "react";

// import { useCourse } from "../../context/CourseContext";
// import { sendEnrollmentForm } from "../../store/app-home/enrollmentThunks";
// import { useDispatch, useSelector } from "react-redux";
// import { Download, Upload, CheckCircle, AlertCircle } from 'lucide-react';
// const baseURL = import.meta.env.VITE_B_END;

// export const StudentEnrollmentForm = ({ isOpen, toggle }) => {
//   // Conditional return MUST be first, before any hooks
//   if (!isOpen) return null;

//   const dispatch = useDispatch();
//   const { loading, success, error } = useSelector(
//     (state) => state.enrollment.enrollment
//   );

//   const { isAuthenticated, user } = useSelector((state) => state.register);

//   const userId = user?._id || null;
//   const { courseName, coursePrice } = useCourse();

//   useEffect(() => {
//     if (isOpen && courseName) {
//       setFormData((prevForm) => ({
//         ...prevForm,
//         interestedCourse: courseName,
//         feeAmount: coursePrice || ""
//       }));
//     }
//   }, [isOpen, courseName, coursePrice]);

//   useEffect(() => {
//     if (isOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "";
//     }

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [isOpen]);

//   const modalRef = useRef(null);

//   // Detect clicks outside modal
//   useEffect(() => {
//     const handleOutsideClick = (event) => {
//       if (modalRef.current && !modalRef.current.contains(event.target)) {
//         toggle();
//       }
//     };

//     if (isOpen) {
//       document.addEventListener("mousedown", handleOutsideClick);
//     }
//     return () => {
//       document.removeEventListener("mousedown", handleOutsideClick);
//     };
//   }, [isOpen, toggle]);

//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState({
//     userId: userId,
//     // Personal Information
//     fullName: '',
//     dateOfBirth: '',
//     gender: '',
//     email: '',
//     phone: '',
//     alternatePhone: '',

//     // Address Information
//     address: '',
//     city: '',
//     state: '',
//     country: '',
//     postalCode: '',

//     // Emergency Contact
//     emergencyContactName: '',
//     emergencyContactRelation: '',
//     emergencyContactPhone: '',

//     // Educational Background
//     studentCategory: '',
//     currentEducationLevel: '',

//     // High School Details
//     highSchoolName: '',
//     highSchoolBoard: '',
//     highSchoolYear: '',
//     highSchoolPercentage: '',

//     // Pre-University/12th Details
//     preUniversityName: '',
//     preUniversityBoard: '',
//     preUniversityYear: '',
//     preUniversityPercentage: '',
//     preUniversityStream: '',

//     // Undergraduate Details
//     ugCollegeName: '',
//     ugUniversity: '',
//     ugDegree: '',
//     ugSpecialization: '',
//     ugYear: '',
//     ugCGPA: '',

//     // Postgraduate Details
//     pgCollegeName: '',
//     pgUniversity: '',
//     pgDegree: '',
//     pgSpecialization: '',
//     pgYear: '',
//     pgCGPA: '',

//     // Professional Details
//     isWorking: '',
//     companyName: '',
//     designation: '',
//     yearsOfExperience: '',
//     currentSalary: '',
//     industry: '',

//     // Course Selection
//     interestedCourse: '',
//     preferredBatch: '',
//     learningMode: '',
//     courseLevel: '',

//     // Additional Information
//     howDidYouHear: '',
//     previousOnlineCourses: '',
//     goals: '',
//     specialRequirements: '',

//     // Document Uploads
//     photo: null,
//     idProof: null,
//     highSchoolCertificate: null,
//     preUniversityCertificate: null,
//     ugCertificate: null,
//     pgCertificate: null,
//     experienceLetter: null,

//     // Consent
//     termsAccepted: false,
//     dataPrivacyAccepted: false,
//     receiveUpdates: false,
//   });

//   const [errors, setErrors] = useState({});
//   const [submitStatus, setSubmitStatus] = useState(null);

//   const studentCategories = [
//     'High School Student (9th-10th)',
//     'Pre-University Student (11th-12th)',
//     'Undergraduate Student',
//     'Graduate/Completed UG',
//     'Postgraduate Student',
//     'Post Graduate/Completed PG',
//     'Working Professional',
//   ];

//   const learningModes = ['Online', 'Offline', 'Hybrid'];
//   const courseLevels = ['Beginner', 'Intermediate', 'Advanced', 'Professional'];

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));

//     // Clear error for this field
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   const handleFileChange = (e) => {
//     const { name, files } = e.target;
//     if (files && files[0]) {
//       setFormData(prev => ({
//         ...prev,
//         [name]: files[0]
//       }));
//     }
//   };

//   const validateStep = (step) => {
//     const newErrors = {};

//     if (step === 1) {
//       if (!formData.fullName) newErrors.fullName = 'Full name is required';
//       if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
//       if (!formData.gender) newErrors.gender = 'Gender is required';
//       if (!formData.email) newErrors.email = 'Email is required';
//       else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
//       if (!formData.phone) newErrors.phone = 'Phone number is required';
//       else if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Phone number must be 10 digits';
//     }

//     if (step === 2) {
//       if (!formData.address) newErrors.address = 'Address is required';
//       if (!formData.city) newErrors.city = 'City is required';
//       if (!formData.state) newErrors.state = 'State is required';
//       if (!formData.country) newErrors.country = 'Country is required';
//       if (!formData.postalCode) newErrors.postalCode = 'Postal code is required';
//     }

//     if (step === 3) {
//       if (!formData.studentCategory) newErrors.studentCategory = 'Student category is required';
//     }

//     if (step === 5) {
//       if (!formData.interestedCourse) newErrors.interestedCourse = 'Please select a course';
//       if (!formData.learningMode) newErrors.learningMode = 'Please select learning mode';
//     }

//     if (step === 6) {
//       if (!formData.termsAccepted) newErrors.termsAccepted = 'You must accept the terms';
//       if (!formData.dataPrivacyAccepted) newErrors.dataPrivacyAccepted = 'You must accept data privacy policy';
//       if (!formData.receiveUpdates) newErrors.receiveUpdates = 'Please confirm if you wish to receive updates';

//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const nextStep = () => {
//     if (validateStep(currentStep)) {
//       setCurrentStep(prev => Math.min(prev + 1, 6));
//     }
//   };

//   const prevStep = () => {
//     setCurrentStep(prev => Math.max(prev - 1, 1));
//   };

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   if (!validateStep(6)) {
//     return;
//   }

//   const submitData = new FormData();

//   // Append text fields
//   Object.keys(formData).forEach((key) => {
//     if (formData[key] !== null && typeof formData[key] !== "object") {
//       submitData.append(key, formData[key]);
//     }
//   });

//   // Append files
//   const fileFields = [
//     "photo",
//     "idProof",
//     "highSchoolCertificate",
//     "preUniversityCertificate",
//     "ugCertificate",
//     "pgCertificate",
//     "experienceLetter",
//   ];
//   fileFields.forEach((field) => {
//     if (formData[field]) {
//       submitData.append(field, formData[field]);
//     }
//   });

//   try {
//     const response = await fetch(`${baseURL}/student-enrollment/create`, {
//       method: "POST",
//       body: submitData,
//     });

//     const result = await response.json();

//     if (response.ok && result.success) {
//       // ✅ Show message along with application ID from backend
//       setSubmitStatus({ type: 'success', message: 'Enrollment submitted successfully! Application ID: ' + result.applicationId });

//     } else {
//       // ✅ Show backend error message if available
//       setSubmitStatus({
//         type: "error",
//         message: result.error || "Submission failed. Please try again.",
//       });
//     }
//   } catch (error) {
//     setSubmitStatus({
//       type: "error",
//       message: "Network error. Please check your connection and try again.",
//     });
//   }
// };



//   const downloadTemplate = () => {
//     const templateData = {
//       personalInfo: {
//         fullName: '',
//         dateOfBirth: 'YYYY-MM-DD',
//         gender: 'Male/Female/Other',
//         email: '',
//         phone: '',
//         alternatePhone: ''
//       },
//       address: {
//         address: '',
//         city: '',
//         state: '',
//         country: '',
//         postalCode: ''
//       },
//       emergencyContact: {
//         name: '',
//         relation: '',
//         phone: ''
//       },
//       education: {
//         studentCategory: 'Select from: High School/Pre-University/Undergraduate/Graduate/Postgraduate/Working Professional',
//         highSchool: { name: '', board: '', year: '', percentage: '' },
//         preUniversity: { name: '', board: '', year: '', percentage: '', stream: '' },
//         undergraduate: { college: '', university: '', degree: '', specialization: '', year: '', cgpa: '' },
//         postgraduate: { college: '', university: '', degree: '', specialization: '', year: '', cgpa: '' }
//       },
//       professional: {
//         isWorking: 'Yes/No',
//         company: '',
//         designation: '',
//         experience: '',
//         salary: '',
//         industry: ''
//       },
//       coursePreferences: {
//         interestedCourse: '',
//         preferredBatch: '',
//         learningMode: 'Online/Offline/Hybrid',
//         courseLevel: 'Beginner/Intermediate/Advanced/Professional'
//       },
//       additional: {
//         howDidYouHear: '',
//         previousOnlineCourses: '',
//         goals: '',
//         specialRequirements: ''
//       },
//       requiredDocuments: [
//         'Passport size photo',
//         'ID Proof (Aadhar/PAN/Passport)',
//         'Educational Certificates',
//         'Experience Letter (if applicable)'
//       ]
//     };

//     const blob = new Blob([JSON.stringify(templateData, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = 'GoEducated_Enrollment_Template.json';
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };

//   const renderStepIndicator = () => (
//     <div className="step-indicator">
//       {[1, 2, 3, 4, 5, 6].map((step) => (
//         <div key={step} className={`step ${currentStep >= step ? 'active' : ''}`}>
//           <div className="step-number">{step}</div>
//           <div className="step-label">
//             {step === 1 && 'Personal'}
//             {step === 2 && 'Address'}
//             {step === 3 && 'Education'}
//             {step === 4 && 'Professional'}
//             {step === 5 && 'Course'}
//             {step === 6 && 'Review'}
//           </div>
//         </div>
//       ))}
//     </div>
//   );

//   const renderStep1 = () => (
//     <div className="form-step">
//       <h2 className="form-section-title">Personal Information</h2>

//       <div className="form-grid">
//         <div className="form-field">
//           <label className="form-label">Full Name *</label>
//           <input
//             type="text"
//             name="fullName"
//             value={formData.fullName}
//             onChange={handleInputChange}
//             className="form-input"
//             placeholder="Enter your full name"
//             required
//           />
//           {errors.fullName && <p className="error-message">{errors.fullName}</p>}
//         </div>

//         <div className="form-field">
//           <label className="form-label">Date of Birth *</label>
//           <input
//             type="date"
//             name="dateOfBirth"
//             value={formData.dateOfBirth}
//             onChange={handleInputChange}
//             className="form-input"
//             required
//           />
//           {errors.dateOfBirth && <p className="error-message">{errors.dateOfBirth}</p>}
//         </div>

//         <div className="form-field">
//           <label className="form-label">Gender *</label>
//           <select
//             name="gender"
//             value={formData.gender}
//             onChange={handleInputChange}
//             className="form-input"
//             required
//           >
//             <option value="">Select Gender</option>
//             <option value="Male">Male</option>
//             <option value="Female">Female</option>
//             <option value="Other">Other</option>
//             <option value="Prefer not to say">Prefer not to say</option>
//           </select>
//           {errors.gender && <p className="error-message">{errors.gender}</p>}
//         </div>

//         <div className="form-field">
//           <label className="form-label">Email Address *</label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleInputChange}
//             className="form-input"
//             placeholder="your.email@example.com"
//             required
//           />
//           {errors.email && <p className="error-message">{errors.email}</p>}
//         </div>

//         <div className="form-field">
//           <label className="form-label">Phone Number *</label>
//           <input
//             type="tel"
//             name="phone"
//             value={formData.phone}
//             onChange={handleInputChange}
//             className="form-input"
//             placeholder="10-digit mobile number"
//             maxLength="10"
//             required
//           />
//           {errors.phone && <p className="error-message">{errors.phone}</p>}
//         </div>

//         <div className="form-field">
//           <label className="form-label">Alternate Phone Number</label>
//           <input
//             type="tel"
//             name="alternatePhone"
//             value={formData.alternatePhone}
//             onChange={handleInputChange}
//             className="form-input"
//             placeholder="Optional"
//             maxLength="10"
//           />
//         </div>
//       </div>

//       <div className="form-field">
//         <label className="form-label">Upload Photo</label>
//         <input
//           type="file"
//           name="photo"
//           onChange={handleFileChange}
//           accept="image/*"
//           className="form-input-file"
//         />
//         <div className="file-hint">Choose File No file chosen</div>
//       </div>
//     </div>
//   );

//   const renderStep2 = () => (
//     <div className="form-step">
//       <h2 className="form-section-title">Address & Emergency Contact</h2>

//       <div className="form-field">
//         <label className="form-label">Address *</label>
//         <textarea
//           name="address"
//           value={formData.address}
//           onChange={handleInputChange}
//           className="form-textarea"
//           rows="3"
//           placeholder="Enter your complete address"
//           required
//         />
//         {errors.address && <p className="error-message">{errors.address}</p>}
//       </div>

//       <div className="form-grid">
//         <div className="form-field">
//           <label className="form-label">City *</label>
//           <input
//             type="text"
//             name="city"
//             value={formData.city}
//             onChange={handleInputChange}
//             className="form-input"
//             required
//           />
//           {errors.city && <p className="error-message">{errors.city}</p>}
//         </div>

//         <div className="form-field">
//           <label className="form-label">State *</label>
//           <input
//             type="text"
//             name="state"
//             value={formData.state}
//             onChange={handleInputChange}
//             className="form-input"
//             required
//           />
//           {errors.state && <p className="error-message">{errors.state}</p>}
//         </div>

//         <div className="form-field">
//           <label className="form-label">Country *</label>
//           <input
//             type="text"
//             name="country"
//             value={formData.country}
//             onChange={handleInputChange}
//             className="form-input"
//             required
//           />
//           {errors.country && <p className="error-message">{errors.country}</p>}
//         </div>

//         <div className="form-field">
//           <label className="form-label">Postal Code *</label>
//           <input
//             type="text"
//             name="postalCode"
//             value={formData.postalCode}
//             onChange={handleInputChange}
//             className="form-input"
//             maxLength="6"
//             required
//           />
//           {errors.postalCode && <p className="error-message">{errors.postalCode}</p>}
//         </div>
//       </div>

//       <div className="emergency-contact-section">
//         <h3 className="form-subsection-title">Emergency Contact</h3>
//         <div className="form-grid">
//           <div className="form-field">
//             <label className="form-label">Emergency Contact Name</label>
//             <input
//               type="text"
//               name="emergencyContactName"
//               value={formData.emergencyContactName}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Relationship</label>
//             <input
//               type="text"
//               name="emergencyContactRelation"
//               value={formData.emergencyContactRelation}
//               onChange={handleInputChange}
//               className="form-input"
//               placeholder="e.g., Parent, Spouse, Sibling"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Phone Number</label>
//             <input
//               type="tel"
//               name="emergencyContactPhone"
//               value={formData.emergencyContactPhone}
//               onChange={handleInputChange}
//               className="form-input"
//               maxLength="10"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   const renderStep3 = () => (
//     <div className="form-step">
//       <h2 className="form-section-title">Educational Background</h2>

//       <div className="form-field">
//         <label className="form-label">Student Category *</label>
//         <select
//           name="studentCategory"
//           value={formData.studentCategory}
//           onChange={handleInputChange}
//           className="form-input"
//           required
//         >
//           <option value="">Select Category</option>
//           {studentCategories.map(category => (
//             <option key={category} value={category}>{category}</option>
//           ))}
//         </select>
//         {errors.studentCategory && <p className="error-message">{errors.studentCategory}</p>}
//       </div>

//       {/* High School Details */}
//       <div className="education-section">
//         <h3 className="form-subsection-title">High School (10th Standard)</h3>

//         <div className="form-grid">
//           <div className="form-field">
//             <label className="form-label">School Name</label>
//             <input
//               type="text"
//               name="highSchoolName"
//               value={formData.highSchoolName}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Board</label>
//             <input
//               type="text"
//               name="highSchoolBoard"
//               value={formData.highSchoolBoard}
//               onChange={handleInputChange}
//               className="form-input"
//               placeholder="e.g., CBSE, ICSE, State Board"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Year of Passing</label>
//             <input
//               type="text"
//               name="highSchoolYear"
//               value={formData.highSchoolYear}
//               onChange={handleInputChange}
//               className="form-input"
//               placeholder="YYYY"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Percentage/CGPA</label>
//             <input
//               type="text"
//               name="highSchoolPercentage"
//               value={formData.highSchoolPercentage}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>
//         </div>

//         <div className="form-field">
//           <label className="form-label">Upload Certificate</label>
//           <input
//             type="file"
//             name="highSchoolCertificate"
//             onChange={handleFileChange}
//             accept=".pdf,.jpg,.jpeg,.png"
//             className="form-input-file"
//           />
//           <div className="file-hint">Choose File No file chosen</div>
//         </div>
//       </div>

//       {/* Pre-University Details */}
//       <div className="education-section">
//         <h3 className="form-subsection-title">Pre-University (12th Standard)</h3>

//         <div className="form-grid">
//           <div className="form-field">
//             <label className="form-label">College/School Name</label>
//             <input
//               type="text"
//               name="preUniversityName"
//               value={formData.preUniversityName}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Board</label>
//             <input
//               type="text"
//               name="preUniversityBoard"
//               value={formData.preUniversityBoard}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Year of Passing</label>
//             <input
//               type="text"
//               name="preUniversityYear"
//               value={formData.preUniversityYear}
//               onChange={handleInputChange}
//               className="form-input"
//               placeholder="YYYY"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Percentage/CGPA</label>
//             <input
//               type="text"
//               name="preUniversityPercentage"
//               value={formData.preUniversityPercentage}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Stream</label>
//             <select
//               name="preUniversityStream"
//               value={formData.preUniversityStream}
//               onChange={handleInputChange}
//               className="form-input"
//             >
//               <option value="">Select Stream</option>
//               <option value="Science">Science</option>
//               <option value="Commerce">Commerce</option>
//               <option value="Arts">Arts</option>
//             </select>
//           </div>
//         </div>

//         <div className="form-field">
//           <label className="form-label">Upload Certificate</label>
//           <input
//             type="file"
//             name="preUniversityCertificate"
//             onChange={handleFileChange}
//             accept=".pdf,.jpg,.jpeg,.png"
//             className="form-input-file"
//           />
//           <div className="file-hint">Choose File No file chosen</div>
//         </div>
//       </div>

//       {/* Undergraduate Details */}
//       <div className="education-section">
//         <h3 className="form-subsection-title">Undergraduate Degree</h3>

//         <div className="form-grid">
//           <div className="form-field">
//             <label className="form-label">College Name</label>
//             <input
//               type="text"
//               name="ugCollegeName"
//               value={formData.ugCollegeName}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">University</label>
//             <input
//               type="text"
//               name="ugUniversity"
//               value={formData.ugUniversity}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Degree</label>
//             <input
//               type="text"
//               name="ugDegree"
//               value={formData.ugDegree}
//               onChange={handleInputChange}
//               className="form-input"
//               placeholder="e.g., B.Tech, B.Com, BA"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Specialization</label>
//             <input
//               type="text"
//               name="ugSpecialization"
//               value={formData.ugSpecialization}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Year of Passing</label>
//             <input
//               type="text"
//               name="ugYear"
//               value={formData.ugYear}
//               onChange={handleInputChange}
//               className="form-input"
//               placeholder="YYYY"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">CGPA/Percentage</label>
//             <input
//               type="text"
//               name="ugCGPA"
//               value={formData.ugCGPA}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>
//         </div>

//         <div className="form-field">
//           <label className="form-label">Upload Certificate</label>
//           <input
//             type="file"
//             name="ugCertificate"
//             onChange={handleFileChange}
//             accept=".pdf,.jpg,.jpeg,.png"
//             className="form-input-file"
//           />
//           <div className="file-hint">Choose File No file chosen</div>
//         </div>
//       </div>

//       {/* Postgraduate Details */}
//       <div className="education-section">
//         <h3 className="form-subsection-title">Postgraduate Degree (If Applicable)</h3>

//         <div className="form-grid">
//           <div className="form-field">
//             <label className="form-label">College/Institute Name</label>
//             <input
//               type="text"
//               name="pgCollegeName"
//               value={formData.pgCollegeName}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">University</label>
//             <input
//               type="text"
//               name="pgUniversity"
//               value={formData.pgUniversity}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Degree</label>
//             <input
//               type="text"
//               name="pgDegree"
//               value={formData.pgDegree}
//               onChange={handleInputChange}
//               className="form-input"
//               placeholder="e.g., M.Tech, MBA, MA"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Specialization</label>
//             <input
//               type="text"
//               name="pgSpecialization"
//               value={formData.pgSpecialization}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">Year of Passing</label>
//             <input
//               type="text"
//               name="pgYear"
//               value={formData.pgYear}
//               onChange={handleInputChange}
//               className="form-input"
//               placeholder="YYYY"
//             />
//           </div>

//           <div className="form-field">
//             <label className="form-label">CGPA/Percentage</label>
//             <input
//               type="text"
//               name="pgCGPA"
//               value={formData.pgCGPA}
//               onChange={handleInputChange}
//               className="form-input"
//             />
//           </div>
//         </div>

//         <div className="form-field">
//           <label className="form-label">Upload Certificate</label>
//           <input
//             type="file"
//             name="pgCertificate"
//             onChange={handleFileChange}
//             accept=".pdf,.jpg,.jpeg,.png"
//             className="form-input-file"
//           />
//           <div className="file-hint">Choose File No file chosen</div>
//         </div>
//       </div>
//     </div>
//   );

//   const renderStep4 = () => (
//     <div className="form-step">
//       <h2 className="form-section-title">Professional Details</h2>

//       <div className="form-field">
//         <label className="form-label">Are you currently working?</label>
//         <select
//           name="isWorking"
//           value={formData.isWorking}
//           onChange={handleInputChange}
//           className="form-input"
//         >
//           <option value="">Select Option</option>
//           <option value="Yes">Yes</option>
//           <option value="No">No</option>
//         </select>
//       </div>

//       {formData.isWorking === 'Yes' && (
//         <div className="professional-details">
//           <div className="form-grid">
//             <div className="form-field">
//               <label className="form-label">Company Name</label>
//               <input
//                 type="text"
//                 name="companyName"
//                 value={formData.companyName}
//                 onChange={handleInputChange}
//                 className="form-input"
//               />
//             </div>

//             <div className="form-field">
//               <label className="form-label">Designation</label>
//               <input
//                 type="text"
//                 name="designation"
//                 value={formData.designation}
//                 onChange={handleInputChange}
//                 className="form-input"
//               />
//             </div>

//             <div className="form-field">
//               <label className="form-label">Years of Experience</label>
//               <input
//                 type="text"
//                 name="yearsOfExperience"
//                 value={formData.yearsOfExperience}
//                 onChange={handleInputChange}
//                 className="form-input"
//                 placeholder="e.g., 2.5"
//               />
//             </div>

//             <div className="form-field">
//               <label className="form-label">Industry</label>
//               <input
//                 type="text"
//                 name="industry"
//                 value={formData.industry}
//                 onChange={handleInputChange}
//                 className="form-input"
//                 placeholder="e.g., IT, Finance, Healthcare"
//               />
//             </div>

//             <div className="form-field">
//               <label className="form-label">Current Annual Salary (Optional)</label>
//               <input
//                 type="text"
//                 name="currentSalary"
//                 value={formData.currentSalary}
//                 onChange={handleInputChange}
//                 className="form-input"
//                 placeholder="In your local currency"
//               />
//             </div>
//           </div>

//           <div className="form-field">
//             <label className="form-label">Upload Experience Letter (Optional)</label>
//             <input
//               type="file"
//               name="experienceLetter"
//               onChange={handleFileChange}
//               accept=".pdf,.jpg,.jpeg,.png"
//               className="form-input-file"
//             />
//             <div className="file-hint">Choose File No file chosen</div>
//           </div>
//         </div>
//       )}

//       <div className="form-field">
//         <label className="form-label">Upload ID Proof (Aadhar/PAN/Passport)</label>
//         <input
//           type="file"
//           name="idProof"
//           onChange={handleFileChange}
//           accept=".pdf,.jpg,.jpeg,.png"
//           className="form-input-file"
//         />
//         <div className="file-hint">Choose File No file chosen</div>
//         <div className="file-info">Accepted formats: PDF, JPG, PNG (Max 5MB)</div>
//       </div>
//     </div>
//   );

//   const renderStep5 = () => (
//     <div className="form-step">
//       <h2 className="form-section-title">Course Preferences</h2>

//       <div className="form-grid">
//         <div className="form-field">
//           <label className="form-label">Interested Course *</label>
//           <input
//             type="text"
//             name="interestedCourse"
//             value={formData.interestedCourse}
//             onChange={handleInputChange}
//             className="form-input"
//             placeholder="Enter the course you're interested in"
//             required
//           />
//           {errors.interestedCourse && <p className="error-message">{errors.interestedCourse}</p>}
//         </div>

//         <div className="form-field">
//           <label className="form-label">Preferred Learning Mode *</label>
//           <select
//             name="learningMode"
//             value={formData.learningMode}
//             onChange={handleInputChange}
//             className="form-input"
//             required
//           >
//             <option value="">Select Mode</option>
//             {learningModes.map(mode => (
//               <option key={mode} value={mode}>{mode}</option>
//             ))}
//           </select>
//           {errors.learningMode && <p className="error-message">{errors.learningMode}</p>}
//         </div>

//         <div className="form-field">
//           <label className="form-label">Course Level</label>
//           <select
//             name="courseLevel"
//             value={formData.courseLevel}
//             onChange={handleInputChange}
//             className="form-input"
//           >
//             <option value="">Select Level</option>
//             {courseLevels.map(level => (
//               <option key={level} value={level}>{level}</option>
//             ))}
//           </select>
//         </div>

//         <div className="form-field">
//           <label className="form-label">Preferred Batch Time</label>
//           <input
//             type="text"
//             name="preferredBatch"
//             value={formData.preferredBatch}
//             onChange={handleInputChange}
//             className="form-input"
//             placeholder="e.g., Morning, Evening, Weekend"
//           />
//         </div>
//       </div>

//       <div className="form-field">
//         <label className="form-label">How did you hear about us?</label>
//         <select
//           name="howDidYouHear"
//           value={formData.howDidYouHear}
//           onChange={handleInputChange}
//           className="form-input"
//         >
//           <option value="">Select Option</option>
//           <option value="Google Search">Google Search</option>
//           <option value="Social Media">Social Media</option>
//           <option value="Friend/Family Referral">Friend/Family Referral</option>
//           <option value="Advertisement">Advertisement</option>
//           <option value="Education Fair">Education Fair</option>
//           <option value="Other">Other</option>
//         </select>
//       </div>

//       <div className="form-field">
//         <label className="form-label">Have you taken any online courses before?</label>
//         <textarea
//           name="previousOnlineCourses"
//           value={formData.previousOnlineCourses}
//           onChange={handleInputChange}
//           className="form-textarea"
//           rows="2"
//           placeholder="List any previous online courses or platforms"
//         />
//       </div>

//       <div className="form-field">
//         <label className="form-label">Your Learning Goals</label>
//         <textarea
//           name="goals"
//           value={formData.goals}
//           onChange={handleInputChange}
//           className="form-textarea"
//           rows="3"
//           placeholder="What do you hope to achieve through this course?"
//         />
//       </div>

//       <div className="form-field">
//         <label className="form-label">Special Requirements or Accommodations</label>
//         <textarea
//           name="specialRequirements"
//           value={formData.specialRequirements}
//           onChange={handleInputChange}
//           className="form-textarea"
//           rows="2"
//           placeholder="Any accessibility needs or special requirements"
//         />
//       </div>
//     </div>
//   );

//   const renderStep6 = () => (
//     <div className="review-submit-step">
//       <h2 className="section-title">Review & Submit</h2>

//       <div className="summary-container">
//         <h3 className="subsection-header">Application Summary</h3>

//         <div className="summary-items-grid">
//           <div className="summary-item-row">
//             <span className="item-label">Full Name:</span>
//             <span className="item-value">{formData.fullName || 'Not provided'}</span>
//           </div>
//           <div className="summary-item-row">
//             <span className="item-label">Email:</span>
//             <span className="item-value">{formData.email || 'Not provided'}</span>
//           </div>
//           <div className="summary-item-row">
//             <span className="item-label">Phone:</span>
//             <span className="item-value">{formData.phone || 'Not provided'}</span>
//           </div>
//           <div className="summary-item-row">
//             <span className="item-label">Student Category:</span>
//             <span className="item-value">{formData.studentCategory || 'Not provided'}</span>
//           </div>
//           <div className="summary-item-row">
//             <span className="item-label">Interested Course:</span>
//             <span className="item-value">{formData.interestedCourse || 'Not provided'}</span>
//           </div>
//           <div className="summary-item-row">
//             <span className="item-label">Learning Mode:</span>
//             <span className="item-value">{formData.learningMode || 'Not provided'}</span>
//           </div>
//         </div>
//       </div>

//       <div className="consent-container">
//         <div className="form-control-group">
//           <div className="checkbox-control">
//             <input
//               type="checkbox"
//               name="termsAccepted"
//               checked={formData.termsAccepted}
//               onChange={handleInputChange}
//               className="checkbox-control-input"
//             />
//             <label className="checkbox-control-label">
//               I agree to the <a href="#" className="terms-link">Terms and Conditions</a> of GoEducated.com <span className="required-asterisk">*</span>
//             </label>
//           </div>
//           {errors.termsAccepted && <p className="validation-error">{errors.termsAccepted}</p>}
//         </div>

//         <div className="form-control-group">
//           <div className="checkbox-control">
//             <input
//               type="checkbox"
//               name="dataPrivacyAccepted"
//               checked={formData.dataPrivacyAccepted}
//               onChange={handleInputChange}
//               className="checkbox-control-input"
//             />
//             <label className="checkbox-control-label">
//               I consent to the collection and processing of my personal data as per the <a href="#" className="terms-link">Privacy Policy</a> <span className="required-asterisk">*</span>
//             </label>
//           </div>
//           {errors.dataPrivacyAccepted && <p className="validation-error">{errors.dataPrivacyAccepted}</p>}
//         </div>

//         {/* Updates Checkbox */}
//         <div className="form-control-group">
//           <div className="checkbox-control">
//             <input
//               type="checkbox"
//               name="receiveUpdates"
//               checked={formData.receiveUpdates || false}
//               onChange={handleInputChange}
//               className="checkbox-control-input"
//             />
//             <label className="checkbox-control-label">
//               I would like to receive updates about courses and programs from GoEducated.com
//             </label>
//           </div>
//           {errors.receiveUpdates && (
//             <p className="validation-error">{errors.receiveUpdates}</p>
//           )}
//         </div>
//       </div>

//       <div className="note-container">
//         <p className="note-content">
//           <span className="note-highlight">Note:</span> Please ensure all information provided is accurate. After submission, you will receive a confirmation email with your application ID. Our admissions team will contact you within 2-3 business days.
//         </p>
//       </div>

//       {submitStatus && (
//         <div className={`submission-status ${submitStatus.type === 'success' ? 'status-success' : 'status-error'}`}>
//           {submitStatus.type === 'success' ? (
//             <CheckCircle className="status-icon" size={24} />
//           ) : (
//             <AlertCircle className="status-icon" size={24} />
//           )}
//           <p className="status-message">{submitStatus.message}</p>
//         </div>
//       )}
//     </div>
//   );

//   return (
//     <div className="enrollment-modal-overlay">
//       <div className="enrollment-modal" ref={modalRef}>
//         <button className="enrollment-modal-close" onClick={toggle}>
//           ✕
//         </button>

//         <div className="enrollment-modal-content">
//           <div className="enrollment-header">
//             <h2 className="enrollment-modal-title">Enrollment Form</h2>
//           </div>

//           <div className="enrollment-form-container">
//             {renderStepIndicator()}

//             <form onSubmit={handleSubmit} className="enrollment-form">
//               {currentStep === 1 && renderStep1()}
//               {currentStep === 2 && renderStep2()}
//               {currentStep === 3 && renderStep3()}
//               {currentStep === 4 && renderStep4()}
//               {currentStep === 5 && renderStep5()}
//               {currentStep === 6 && renderStep6()}

//               <div className="form-navigation">
//                 {currentStep > 1 && (
//                   <button
//                     type="button"
//                     onClick={prevStep}
//                     className="nav-btn prev-btn"
//                   >
//                     Previous
//                   </button>
//                 )}

//                 <div className="nav-right">
//                   {currentStep < 6 ? (
//                     <button
//                       type="button"
//                       onClick={nextStep}
//                       className="nav-btn next-btn"
//                     >
//                       Next Step
//                     </button>
//                   ) : (
//                     <button
//                       type="submit"
//                       disabled={loading}
//                       className="nav-btn submit-btn"
//                     >
//                       {loading ? (
//                         <>
//                           <div className="spinner"></div>
//                           Submitting...
//                         </>
//                       ) : (
//                         "Submit Application"
//                       )}
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </form>
//           </div>

//           <div className="enrollment-footer">
//             <p>© 2025 GoEducated.com | All Rights Reserved</p>
//             <p className="footer-contact">
//               For assistance, contact:{" "}
//               <a href="mailto:support@goeducated.com" className="footer-link">
//                 support@goeducated.com
//               </a>{" "}
//               | +91-XXXX-XXXXXX
//             </p>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .enrollment-modal-overlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: rgba(0, 0, 0, 0.6);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           z-index: 1000;
//           padding: 20px;
//         }

//         .enrollment-modal {
//           background: white;
//           border-radius: 12px;
//           box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
//           width: 100%;
//           max-width: 800px;
//           max-height: 73vh;
//           overflow-y: auto;
//           position: relative;
//         }

//         .enrollment-modal-close {
//           position: absolute;
//           top: 20px;
//           right: 20px;
//           background: none;
//           border: none;
//           font-size: 24px;
//           cursor: pointer;
//           color: #666;
//           z-index: 10;
//         }

//         .enrollment-modal-close:hover {
//           color: #333;
//         }

//         .enrollment-modal-content {
//           padding: 40px;
//         }

//         .enrollment-header {
//           text-align: center;
//           margin-bottom: 30px;
//           border-bottom: 2px solid #f0f0f0;
//           padding-bottom: 20px;
//         }

//         .enrollment-title {
//           font-size: 32px;
//           font-weight: bold;
//           color: #1e40af;
//           margin: 0 0 8px 0;
//         }

//         .enrollment-subtitle {
//           font-size: 16px;
//           color: #666;
//           margin: 0 0 20px 0;
//         }

//         .download-template-btn {
//           display: inline-flex;
//           align-items: center;
//           gap: 8px;
//           background: #059669;
//           color: white;
//           border: none;
//           padding: 12px 24px;
//           border-radius: 8px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: background 0.2s;
//         }

//         .download-template-btn:hover {
//           background: #047857;
//         }

//         .btn-icon {
//           width: 20px;
//           height: 20px;
//         }

//         .step-indicator {
//           display: flex;
//           justify-content: space-between;
//           margin-bottom: 40px;
//           position: relative;
//         }

//         .step-indicator::before {
//           content: '';
//           position: absolute;
//           top: 20px;
//           left: 0;
//           right: 0;
//           height: 2px;
//           background: #e5e7eb;
//           z-index: 1;
//         }

//         .step {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           position: relative;
//           z-index: 2;
//         }

//         .step-number {
//           width: 40px;
//           height: 40px;
//           border-radius: 50%;
//           background: #e5e7eb;
//           color: #6b7280;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-weight: bold;
//           margin-bottom: 8px;
//           border: 3px solid white;
//         }

//         .step.active .step-number {
//           background: #890c25;
//           color: white;
//         }

//         .step-label {
//           font-size: 12px;
//           color: #6b7280;
//           font-weight: 500;
//         }

//         .step.active .step-label {
//           color: #890c25;
//         }

//         .form-step {
//           margin-bottom: 30px;
//         }

//         .form-section-title {
//           font-size: 24px;
//           font-weight: 600;
//           color: #1f2937;
//           margin-bottom: 24px;
//           border-bottom: 2px solid #f3f4f6;
//           padding-bottom: 12px;
//         }

//         .form-subsection-title {
//           font-size: 18px;
//           font-weight: 600;
//           color: #374151;
//           margin: 24px 0 16px 0;
//         }

//         .form-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 20px;
//           margin-bottom: 20px;
//         }

//         .form-field {
//           margin-bottom: 20px;
//         }

//         .form-label {
//           display: block;
//           font-weight: 500;
//           color: #374151;
//           margin-bottom: 6px;
//           font-size: 14px;
//         }

//         .form-input, .form-textarea, select.form-input {
//           width: 100%;
//           padding: 12px 16px;
//           border: 2px solid #e5e7eb;
//           border-radius: 8px;
//           font-size: 14px;
//           transition: border-color 0.2s;
//           background: white;
//         }

//         .form-input:focus, .form-textarea:focus, select.form-input:focus {
//           outline: none;
//           border-color: #3b82f6;
//           box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
//         }

//         .form-textarea {
//           resize: vertical;
//           min-height: 80px;
//         }

//         .form-input-file {
//           width: 100%;
//           padding: 12px 16px;
//           border: 2px dashed #d1d5db;
//           border-radius: 8px;
//           background: #f9fafb;
//           cursor: pointer;
//         }

//         .file-hint {
//           font-size: 12px;
//           color: #6b7280;
//           margin-top: 4px;
//         }

//         .error-message {
//           color: #dc2626;
//           font-size: 12px;
//           margin-top: 4px;
//         }

//         .emergency-contact-section {
//           margin-top: 30px;
//           padding-top: 20px;
//           border-top: 1px solid #e5e7eb;
//         }

//         .form-navigation {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-top: 40px;
//           padding-top: 20px;
//           border-top: 1px solid #e5e7eb;
//         }

//         .nav-right {
//           margin-left: auto;
//         }

//         .nav-btn {
//           padding: 12px 32px;
//           border: none;
//           border-radius: 8px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.2s;
//           font-size: 14px;
//         }

//         .prev-btn {
//           background: #f3f4f6;
//           color: #374151;
//         }

//         .prev-btn:hover {
//           background: #e5e7eb;
//         }

//         .next-btn, .submit-btn {
//           background: #890c25;
//           color: white;
//         }

//         .next-btn:hover, .submit-btn:hover {
//           background: #890c25;
//         }

//         .submit-btn:disabled {
//           background: #9ca3af;
//           cursor: not-allowed;
//         }

//         .spinner {
//           display: inline-block;
//           width: 16px;
//           height: 16px;
//           border: 2px solid #ffffff;
//           border-radius: 50%;
//           border-top-color: transparent;
//           animation: spin 1s ease-in-out infinite;
//           margin-right: 8px;
//         }

//         @keyframes spin {
//           to { transform: rotate(360deg); }
//         }

//         .enrollment-footer {
//           text-align: center;
//           margin-top: 40px;
//           padding-top: 20px;
//           border-top: 1px solid #e5e7eb;
//           color: #6b7280;
//           font-size: 12px;
//         }

//         .footer-contact {
//           margin-top: 8px;
//         }

//         .footer-link {
//           color: #2563eb;
//           text-decoration: none;
//         }

//         .footer-link:hover {
//           text-decoration: underline;
//         }

//         @media (max-width: 768px) {
//           .enrollment-modal-content {
//             padding: 20px;
//           }

//           .form-grid {
//             grid-template-columns: 1fr;
//             gap: 16px;
//           }

//           .step-indicator {
//             flex-wrap: wrap;
//             gap: 16px;
//           }

//           .step {
//             flex: 1;
//             min-width: 80px;
//           }

//           .nav-btn {
//             padding: 10px 20px;
//             font-size: 12px;
//           }
//         }

//         /* Review & Submit Step Styles */
// .review-submit-step {
//   max-width: 800px;
//   margin: 0 auto;
//   padding: 20px;
// }

// .section-title {
//   color: #2c3e50;
//   font-size: 28px;
//   font-weight: 600;
//   margin-bottom: 30px;
//   text-align: left;
//   padding-bottom: 10px;
// }

// /* Summary Section */
// .summary-container {
//   background: #f8f9fa;
//   border-radius: 12px;
//   padding: 25px;
//   margin-bottom: 30px;
//   border: 1px solid #e9ecef;
// }

// .subsection-header {
//   color: #2c3e50;
//   font-size: 20px;
//   font-weight: 600;
//   margin-bottom: 20px;
//   padding-bottom: 10px;
//   border-bottom: 1px solid #dee2e6;
// }

// .summary-items-grid {
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//   gap: 16px;
// }

// .summary-item-row {
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   padding: 12px 0;
//   border-bottom: 1px solid #f1f3f4;
// }

// .item-label {
//   color: #5f6368;
//   font-weight: 500;
//   font-size: 14px;
//   min-width: 160px;
// }

// .item-value {
//   color: #2c3e50;
//   font-weight: 600;
//   font-size: 14px;
//   text-align: right;
//   flex: 1;
// }

// /* Consent Section */
// .consent-container {
//   background: #ffffff;
//   border-radius: 12px;
//   padding: 25px;
//   margin-bottom: 25px;
//   border: 1px solid #e9ecef;
// }

// .form-control-group {
//   margin-bottom: 20px;
// }

// .checkbox-control {
//   display: flex;
//   align-items: flex-start;
//   gap: 12px;
//   margin-bottom: 15px;
// }

// .checkbox-control-input {
//   width: 18px;
//   height: 18px;
//   margin-top: 2px;
//   accent-color: #3498db;
// }

// .checkbox-control-label {
//   color: #2c3e50;
//   font-size: 14px;
//   line-height: 1.5;
//   flex: 1;
// }

// .required-asterisk {
//   color: #e74c3c;
// }

// .terms-link {
//   color: #3498db;
//   text-decoration: none;
//   font-weight: 500;
// }

// .terms-link:hover {
//   text-decoration: underline;
//   color: #2980b9;
// }

// .validation-error {
//   color: #e74c3c;
//   font-size: 12px;
//   margin-top: 5px;
//   margin-left: 30px;
// }

// /* Note Section */
// .note-container {
//   background: #e8f4fd;
//   border: 1px solid #bee5eb;
//   border-radius: 8px;
//   padding: 20px;
//   margin-bottom: 25px;
// }

// .note-content {
//   color: #2c3e50;
//   font-size: 14px;
//   line-height: 1.5;
//   margin: 0;
// }

// .note-highlight {
//   color: #2c3e50;
//   font-weight: 600;
// }

// /* Status Messages */
// .submission-status {
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   padding: 16px;
//   border-radius: 8px;
//   margin-top: 20px;
// }

// .status-success {
//   background: #d4edda;
//   border: 1px solid #c3e6cb;
//   color: #155724;
// }

// .status-error {
//   background: #f8d7da;
//   border: 1px solid #f5c6cb;
//   color: #721c24;
// }

// .status-icon {
//   flex-shrink: 0;
// }

// .status-message {
//   font-size: 14px;
//   font-weight: 500;
//   margin: 0;
// }

// /* Responsive Design */
// @media (max-width: 768px) {
//   .review-submit-step {
//     padding: 15px;
//   }
  
//   .section-title {
//     font-size: 24px;
//   }
  
//   .summary-container,
//   .consent-container {
//     padding: 20px;
//   }
  
//   .summary-items-grid {
//     grid-template-columns: 1fr;
//     gap: 12px;
//   }
  
//   .summary-item-row {
//     flex-direction: column;
//     align-items: flex-start;
//     gap: 5px;
//   }
  
//   .item-value {
//     text-align: left;
//   }
  
//   .checkbox-control {
//     align-items: flex-start;
//   }
// }
//       `}</style>
//     </div>
//   );
// };






import React, { useEffect } from "react";
import { useState } from "react";
import { useCourse } from "../../context/CourseContext";
import { useDispatch, useSelector } from "react-redux";
import { Download, Upload, CheckCircle, AlertCircle } from 'lucide-react';
import { Layout } from "../../layouts/Layout";
import { useNavigate, useLocation } from "react-router-dom"; // Add useLocation
import loginImg from "../../assets/img/others/login.png";

const baseURL = import.meta.env.VITE_B_END;

export const StudentEnrollmentForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
    const location = useLocation(); // Add this hook

  const { loading, success, error } = useSelector(
    (state) => state.enrollment.enrollment
  );

  const { isAuthenticated, user } = useSelector((state) => state.register);
  const userId = user?._id || null;


  const courseName = location.state?.courseName || "Course Name Not Available";
  const coursePrice = location.state?.coursePrice || "Price Not Available";
  const courseId = location.state?.courseId || "Price Not Available";
  const courseDuration = location.state?.courseDuration || "Price Not Available";

  console.log(courseDuration,courseId,"jjjjjjjjjjjjjjjjjjjjj");
  

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    userId: userId,
    // Personal Information
    fullName: '',
    dateOfBirth: '',
    gender: '',
    email: '',
    phone: '',
    alternatePhone: '',

    // Address Information
    address: '',
    city: '',
    state: '',
    country: '',
    postalCode: '',

    // Emergency Contact
    emergencyContactName: '',
    emergencyContactRelation: '',
    emergencyContactPhone: '',

    // Educational Background
    studentCategory: '',
    currentEducationLevel: '',

    // High School Details
    highSchoolName: '',
    highSchoolBoard: '',
    highSchoolYear: '',
    highSchoolPercentage: '',

    // Pre-University/12th Details
    preUniversityName: '',
    preUniversityBoard: '',
    preUniversityYear: '',
    preUniversityPercentage: '',
    preUniversityStream: '',

    // Undergraduate Details
    ugCollegeName: '',
    ugUniversity: '',
    ugDegree: '',
    ugSpecialization: '',
    ugYear: '',
    ugCGPA: '',

    // Postgraduate Details
    pgCollegeName: '',
    pgUniversity: '',
    pgDegree: '',
    pgSpecialization: '',
    pgYear: '',
    pgCGPA: '',

    // Professional Details
    isWorking: '',
    companyName: '',
    designation: '',
    yearsOfExperience: '',
    currentSalary: '',
    industry: '',

    // Course Selection
    interestedCourse: courseName || '',
    feeAmount: coursePrice || '',
    courseId: courseId || '',
    courseDuration: courseDuration || '',
    preferredBatch: '',
    learningMode: '',
    courseLevel: '',

    // Additional Information
    howDidYouHear: '',
    previousOnlineCourses: '',
    goals: '',
    specialRequirements: '',

    // Document Uploads
    photo: null,
    idProof: null,
    highSchoolCertificate: null,
    preUniversityCertificate: null,
    ugCertificate: null,
    pgCertificate: null,
    experienceLetter: null,

    // Consent
    termsAccepted: false,
    dataPrivacyAccepted: false,
    receiveUpdates: false,
  });

  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);

  const studentCategories = [
    'High School Student (9th-10th)',
    'Pre-University Student (11th-12th)',
    'Undergraduate Student',
    'Graduate/Completed UG',
    'Postgraduate Student',
    'Post Graduate/Completed PG',
    'Working Professional',
  ];

  const learningModes = ['Online', 'Offline', 'Hybrid'];
  const courseLevels = ['Beginner', 'Intermediate', 'Advanced', 'Professional'];

  useEffect(() => {
    if (courseName) {
      setFormData(prevForm => ({
        ...prevForm,
        interestedCourse: courseName,
        feeAmount: coursePrice || ""
      }));
    }
  }, [courseName, coursePrice]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.fullName) newErrors.fullName = 'Full name is required';
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
      if (!formData.gender) newErrors.gender = 'Gender is required';
      if (!formData.email) newErrors.email = 'Email is required';
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      else if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = 'Phone number must be 10 digits';
    }

    if (step === 2) {
      if (!formData.address) newErrors.address = 'Address is required';
      if (!formData.city) newErrors.city = 'City is required';
      if (!formData.state) newErrors.state = 'State is required';
      if (!formData.country) newErrors.country = 'Country is required';
      if (!formData.postalCode) newErrors.postalCode = 'Postal code is required';
    }

    if (step === 3) {
      if (!formData.studentCategory) newErrors.studentCategory = 'Student category is required';
    }

    if (step === 5) {
      if (!formData.interestedCourse) newErrors.interestedCourse = 'Please select a course';
      if (!formData.learningMode) newErrors.learningMode = 'Please select learning mode';
    }

    if (step === 6) {
      if (!formData.termsAccepted) newErrors.termsAccepted = 'You must accept the terms';
      if (!formData.dataPrivacyAccepted) newErrors.dataPrivacyAccepted = 'You must accept data privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 6));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateStep(6)) {
      return;
    }

    const submitData = new FormData();

    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null && typeof formData[key] !== "object") {
        submitData.append(key, formData[key]);
      }
    });

    const fileFields = [
      "photo",
      "idProof",
      "highSchoolCertificate",
      "preUniversityCertificate",
      "ugCertificate",
      "pgCertificate",
      "experienceLetter",
    ];
    fileFields.forEach((field) => {
      if (formData[field]) {
        submitData.append(field, formData[field]);
      }
    });

    try {
      const response = await fetch(`${baseURL}/student-enrollment/create`, {
        method: "POST",
        body: submitData,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Enrollment submitted successfully! Application ID: ' + result.applicationId
        });

        // setTimeout(() => {
        //   navigate('/all-courses-grid');
        // }, 3000);
      } else {
        setSubmitStatus({
          type: "error",
          message: result.error || "Submission failed. Please try again.",
        });
      }
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  };

  const downloadTemplate = () => {
    const templateData = {
      personalInfo: {
        fullName: '',
        dateOfBirth: 'YYYY-MM-DD',
        gender: 'Male/Female/Other',
        email: '',
        phone: '',
        alternatePhone: ''
      },
      address: {
        address: '',
        city: '',
        state: '',
        country: '',
        postalCode: ''
      },
      emergencyContact: {
        name: '',
        relation: '',
        phone: ''
      },
      education: {
        studentCategory: 'Select from: High School/Pre-University/Undergraduate/Graduate/Postgraduate/Working Professional',
        highSchool: { name: '', board: '', year: '', percentage: '' },
        preUniversity: { name: '', board: '', year: '', percentage: '', stream: '' },
        undergraduate: { college: '', university: '', degree: '', specialization: '', year: '', cgpa: '' },
        postgraduate: { college: '', university: '', degree: '', specialization: '', year: '', cgpa: '' }
      },
      professional: {
        isWorking: 'Yes/No',
        company: '',
        designation: '',
        experience: '',
        salary: '',
        industry: ''
      },
      coursePreferences: {
        interestedCourse: '',
        preferredBatch: '',
        learningMode: 'Online/Offline/Hybrid',
        courseLevel: 'Beginner/Intermediate/Advanced/Professional'
      },
      additional: {
        howDidYouHear: '',
        previousOnlineCourses: '',
        goals: '',
        specialRequirements: ''
      },
      requiredDocuments: [
        'Passport size photo',
        'ID Proof (Aadhar/PAN/Passport)',
        'Educational Certificates',
        'Experience Letter (if applicable)'
      ]
    };

    const blob = new Blob([JSON.stringify(templateData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'GoEducated_Enrollment_Template.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderStepIndicator = () => (
    <div className="step-indicator">
      {[1, 2, 3, 4, 5, 6].map((step) => (
        <div key={step} className={`step ${currentStep >= step ? 'active' : ''}`}>
          <div className="step-number">{step}</div>
          <div className="step-label">
            {step === 1 && 'Personal'}
            {step === 2 && 'Address'}
            {step === 3 && 'Education'}
            {step === 4 && 'Professional'}
            {step === 5 && 'Course'}
            {step === 6 && 'Review'}
          </div>
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="form-step">
      <h2 className="form-section-title">Personal Information</h2>

      <div className="form-grid">
        <div className="form-field">
          <label className="form-label">Full Name *</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            placeholder="Enter your full name"
            required
          />
          {errors.fullName && <p className="error-message">{errors.fullName}</p>}
        </div>

        <div className="form-field">
          <label className="form-label">Date of Birth *</label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            required
          />
          {errors.dateOfBirth && <p className="error-message">{errors.dateOfBirth}</p>}
        </div>

        <div className="form-field">
          <label className="form-label">Gender *</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
          {errors.gender && <p className="error-message">{errors.gender}</p>}
        </div>

        <div className="form-field">
          <label className="form-label">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            placeholder="your.email@example.com"
            required
          />
          {errors.email && <p className="error-message">{errors.email}</p>}
        </div>

        <div className="form-field">
          <label className="form-label">Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            placeholder="10-digit mobile number"
            maxLength="10"
            required
          />
          {errors.phone && <p className="error-message">{errors.phone}</p>}
        </div>

        <div className="form-field">
          <label className="form-label">Alternate Phone Number</label>
          <input
            type="tel"
            name="alternatePhone"
            value={formData.alternatePhone}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            placeholder="Optional"
            maxLength="10"
          />
        </div>
      </div>

      <div className="form-field">
        <label className="form-label">Upload Photo</label>
        <input
          type="file"
          name="photo"
          onChange={handleFileChange}
          accept="image/*"
          className="form-input-file"
        />
        <div className="file-hint">Choose File No file chosen</div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="form-step">
      <h2 className="form-section-title">Address & Emergency Contact</h2>

      <div className="form-field">
        <label className="form-label">Address *</label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleInputChange}
          className="td_form_field td_mb_30 td_medium td_white_bg"
          rows="3"
          placeholder="Enter your complete address"
          required
        />
        {errors.address && <p className="error-message">{errors.address}</p>}
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label className="form-label">City *</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            required
          />
          {errors.city && <p className="error-message">{errors.city}</p>}
        </div>

        <div className="form-field">
          <label className="form-label">State *</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            required
          />
          {errors.state && <p className="error-message">{errors.state}</p>}
        </div>

        <div className="form-field">
          <label className="form-label">Country *</label>
          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            required
          />
          {errors.country && <p className="error-message">{errors.country}</p>}
        </div>

        <div className="form-field">
          <label className="form-label">Postal Code *</label>
          <input
            type="text"
            name="postalCode"
            value={formData.postalCode}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            maxLength="6"
            required
          />
          {errors.postalCode && <p className="error-message">{errors.postalCode}</p>}
        </div>
      </div>

      <div className="emergency-contact-section">
        <h3 className="form-subsection-title">Emergency Contact</h3>
        <div className="form-grid">
          <div className="form-field">
            <label className="form-label">Emergency Contact Name</label>
            <input
              type="text"
              name="emergencyContactName"
              value={formData.emergencyContactName}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Relationship</label>
            <input
              type="text"
              name="emergencyContactRelation"
              value={formData.emergencyContactRelation}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
              placeholder="e.g., Parent, Spouse, Sibling"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Phone Number</label>
            <input
              type="tel"
              name="emergencyContactPhone"
              value={formData.emergencyContactPhone}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
              maxLength="10"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="form-step">
      <h2 className="form-section-title">Educational Background</h2>

      <div className="form-field">
        <label className="form-label">Student Category *</label>
        <select
          name="studentCategory"
          value={formData.studentCategory}
          onChange={handleInputChange}
          className="td_form_field td_mb_30 td_medium td_white_bg"
          required
        >
          <option value="">Select Category</option>
          {studentCategories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
        {errors.studentCategory && <p className="error-message">{errors.studentCategory}</p>}
      </div>

      <div className="education-section">
        <h3 className="form-subsection-title">High School (10th Standard)</h3>

        <div className="form-grid">
          <div className="form-field">
            <label className="form-label">School Name</label>
            <input
              type="text"
              name="highSchoolName"
              value={formData.highSchoolName}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Board</label>
            <input
              type="text"
              name="highSchoolBoard"
              value={formData.highSchoolBoard}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
              placeholder="e.g., CBSE, ICSE, State Board"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Year of Passing</label>
            <input
              type="text"
              name="highSchoolYear"
              value={formData.highSchoolYear}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
              placeholder="YYYY"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Percentage/CGPA</label>
            <input
              type="text"
              name="highSchoolPercentage"
              value={formData.highSchoolPercentage}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Upload Certificate</label>
          <input
            type="file"
            name="highSchoolCertificate"
            onChange={handleFileChange}
            accept=".pdf,.jpg,.jpeg,.png"
            className="form-input-file"
          />
          <div className="file-hint">Choose File No file chosen</div>
        </div>
      </div>

      <div className="education-section">
        <h3 className="form-subsection-title">Pre-University (12th Standard)</h3>

        <div className="form-grid">
          <div className="form-field">
            <label className="form-label">College/School Name</label>
            <input
              type="text"
              name="preUniversityName"
              value={formData.preUniversityName}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Board</label>
            <input
              type="text"
              name="preUniversityBoard"
              value={formData.preUniversityBoard}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Year of Passing</label>
            <input
              type="text"
              name="preUniversityYear"
              value={formData.preUniversityYear}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
              placeholder="YYYY"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Percentage/CGPA</label>
            <input
              type="text"
              name="preUniversityPercentage"
              value={formData.preUniversityPercentage}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Stream</label>
            <select
              name="preUniversityStream"
              value={formData.preUniversityStream}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            >
              <option value="">Select Stream</option>
              <option value="Science">Science</option>
              <option value="Commerce">Commerce</option>
              <option value="Arts">Arts</option>
            </select>
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Upload Certificate</label>
          <input
            type="file"
            name="preUniversityCertificate"
            onChange={handleFileChange}
            accept=".pdf,.jpg,.jpeg,.png"
            className="form-input-file"
          />
          <div className="file-hint">Choose File No file chosen</div>
        </div>
      </div>

      <div className="education-section">
        <h3 className="form-subsection-title">Undergraduate Degree</h3>

        <div className="form-grid">
          <div className="form-field">
            <label className="form-label">College Name</label>
            <input
              type="text"
              name="ugCollegeName"
              value={formData.ugCollegeName}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>

          <div className="form-field">
            <label className="form-label">University</label>
            <input
              type="text"
              name="ugUniversity"
              value={formData.ugUniversity}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Degree</label>
            <input
              type="text"
              name="ugDegree"
              value={formData.ugDegree}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
              placeholder="e.g., B.Tech, B.Com, BA"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Specialization</label>
            <input
              type="text"
              name="ugSpecialization"
              value={formData.ugSpecialization}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Year of Passing</label>
            <input
              type="text"
              name="ugYear"
              value={formData.ugYear}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
              placeholder="YYYY"
            />
          </div>

          <div className="form-field">
            <label className="form-label">CGPA/Percentage</label>
            <input
              type="text"
              name="ugCGPA"
              value={formData.ugCGPA}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Upload Certificate</label>
          <input
            type="file"
            name="ugCertificate"
            onChange={handleFileChange}
            accept=".pdf,.jpg,.jpeg,.png"
            className="form-input-file"
          />
          <div className="file-hint">Choose File No file chosen</div>
        </div>
      </div>

      <div className="education-section">
        <h3 className="form-subsection-title">Postgraduate Degree (If Applicable)</h3>

        <div className="form-grid">
          <div className="form-field">
            <label className="form-label">College/Institute Name</label>
            <input
              type="text"
              name="pgCollegeName"
              value={formData.pgCollegeName}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>

          <div className="form-field">
            <label className="form-label">University</label>
            <input
              type="text"
              name="pgUniversity"
              value={formData.pgUniversity}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Degree</label>
            <input
              type="text"
              name="pgDegree"
              value={formData.pgDegree}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
              placeholder="e.g., M.Tech, MBA, MA"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Specialization</label>
            <input
              type="text"
              name="pgSpecialization"
              value={formData.pgSpecialization}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>

          <div className="form-field">
            <label className="form-label">Year of Passing</label>
            <input
              type="text"
              name="pgYear"
              value={formData.pgYear}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
              placeholder="YYYY"
            />
          </div>

          <div className="form-field">
            <label className="form-label">CGPA/Percentage</label>
            <input
              type="text"
              name="pgCGPA"
              value={formData.pgCGPA}
              onChange={handleInputChange}
              className="td_form_field td_mb_30 td_medium td_white_bg"
            />
          </div>
        </div>

        <div className="form-field">
          <label className="form-label">Upload Certificate</label>
          <input
            type="file"
            name="pgCertificate"
            onChange={handleFileChange}
            accept=".pdf,.jpg,.jpeg,.png"
            className="form-input-file"
          />
          <div className="file-hint">Choose File No file chosen</div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="form-step">
      <h2 className="form-section-title">Professional Details</h2>

      <div className="form-field">
        <label className="form-label">Are you currently working?</label>
        <select
          name="isWorking"
          value={formData.isWorking}
          onChange={handleInputChange}
          className="td_form_field td_mb_30 td_medium td_white_bg"
        >
          <option value="">Select Option</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
      </div>

      {formData.isWorking === 'Yes' && (
        <div className="professional-details">
          <div className="form-grid">
            <div className="form-field">
              <label className="form-label">Company Name</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                className="td_form_field td_mb_30 td_medium td_white_bg"
              />
            </div>

            <div className="form-field">
              <label className="form-label">Designation</label>
              <input
                type="text"
                name="designation"
                value={formData.designation}
                onChange={handleInputChange}
                className="td_form_field td_mb_30 td_medium td_white_bg"
              />
            </div>

            <div className="form-field">
              <label className="form-label">Years of Experience</label>
              <input
                type="text"
                name="yearsOfExperience"
                value={formData.yearsOfExperience}
                onChange={handleInputChange}
                className="td_form_field td_mb_30 td_medium td_white_bg"
                placeholder="e.g., 2.5"
              />
            </div>

            <div className="form-field">
              <label className="form-label">Industry</label>
              <input
                type="text"
                name="industry"
                value={formData.industry}
                onChange={handleInputChange}
                className="td_form_field td_mb_30 td_medium td_white_bg"
                placeholder="e.g., IT, Finance, Healthcare"
              />
            </div>

            <div className="form-field">
              <label className="form-label">Current Annual Salary (Optional)</label>
              <input
                type="text"
                name="currentSalary"
                value={formData.currentSalary}
                onChange={handleInputChange}
                className="td_form_field td_mb_30 td_medium td_white_bg"
                placeholder="In your local currency"
              />
            </div>
          </div>

          <div className="form-field">
            <label className="form-label">Upload Experience Letter (Optional)</label>
            <input
              type="file"
              name="experienceLetter"
              onChange={handleFileChange}
              accept=".pdf,.jpg,.jpeg,.png"
              className="form-input-file"
            />
            <div className="file-hint">Choose File No file chosen</div>
          </div>
        </div>
      )}

      <div className="form-field">
        <label className="form-label">Upload ID Proof (Aadhar/PAN/Passport)</label>
        <input
          type="file"
          name="idProof"
          onChange={handleFileChange}
          accept=".pdf,.jpg,.jpeg,.png"
          className="form-input-file"
        />
        <div className="file-hint">Choose File No file chosen</div>
        <div className="file-info">Accepted formats: PDF, JPG, PNG (Max 5MB)</div>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="form-step">
      <h2 className="form-section-title">Course Preferences</h2>

      <div className="form-grid">
        <div className="form-field">
          <label className="form-label">Interested Course *</label>
          <input
            type="text"
            name="interestedCourse"
            value={formData.interestedCourse}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            placeholder="Enter the course you're interested in"
            required
          />
          {errors.interestedCourse && <p className="error-message">{errors.interestedCourse}</p>}
        </div>

        <div className="form-field">
          <label className="form-label">Preferred Learning Mode *</label>
          <select
            name="learningMode"
            value={formData.learningMode}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            required
          >
            <option value="">Select Mode</option>
            {learningModes.map(mode => (
              <option key={mode} value={mode}>{mode}</option>
            ))}
          </select>
          {errors.learningMode && <p className="error-message">{errors.learningMode}</p>}
        </div>

        <div className="form-field">
          <label className="form-label">Course Level</label>
          <select
            name="courseLevel"
            value={formData.courseLevel}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
          >
            <option value="">Select Level</option>
            {courseLevels.map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label className="form-label">Preferred Batch Time</label>
          <input
            type="text"
            name="preferredBatch"
            value={formData.preferredBatch}
            onChange={handleInputChange}
            className="td_form_field td_mb_30 td_medium td_white_bg"
            placeholder="e.g., Morning, Evening, Weekend"
          />
        </div>
      </div>

      <div className="form-field">
        <label className="form-label">How did you hear about us?</label>
        <select
          name="howDidYouHear"
          value={formData.howDidYouHear}
          onChange={handleInputChange}
          className="td_form_field td_mb_30 td_medium td_white_bg"
        >
          <option value="">Select Option</option>
          <option value="Google Search">Google Search</option>
          <option value="Social Media">Social Media</option>
          <option value="Friend/Family Referral">Friend/Family Referral</option>
          <option value="Advertisement">Advertisement</option>
          <option value="Education Fair">Education Fair</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="form-field">
        <label className="form-label">Have you taken any online courses before?</label>
        <textarea
          name="previousOnlineCourses"
          value={formData.previousOnlineCourses}
          onChange={handleInputChange}
          className="td_form_field td_mb_30 td_medium td_white_bg"
          rows="2"
          placeholder="List any previous online courses or platforms"
        />
      </div>

      <div className="form-field">
        <label className="form-label">Your Learning Goals</label>
        <textarea
          name="goals"
          value={formData.goals}
          onChange={handleInputChange}
          className="td_form_field td_mb_30 td_medium td_white_bg"
          rows="3"
          placeholder="What do you hope to achieve through this course?"
        />
      </div>

      <div className="form-field">
        <label className="form-label">Special Requirements or Accommodations</label>
        <textarea
          name="specialRequirements"
          value={formData.specialRequirements}
          onChange={handleInputChange}
          className="td_form_field td_mb_30 td_medium td_white_bg"
          rows="2"
          placeholder="Any accessibility needs or special requirements"
        />
      </div>
    </div>
  );

  const renderStep6 = () => (
    <div className="review-submit-step">
      <h2 className="form-section-title">Review & Submit</h2>

      <div className="summary-container">
        <h3 className="form-subsection-title">Application Summary</h3>

        <div className="summary-items-grid">
          <div className="summary-item-row">
            <span className="item-label">Full Name:</span>
            <span className="item-value">{formData.fullName || 'Not provided'}</span>
          </div>
          <div className="summary-item-row">
            <span className="item-label">Email:</span>
            <span className="item-value">{formData.email || 'Not provided'}</span>
          </div>
          <div className="summary-item-row">
            <span className="item-label">Phone:</span>
            <span className="item-value">{formData.phone || 'Not provided'}</span>
          </div>
          <div className="summary-item-row">
            <span className="item-label">Student Category:</span>
            <span className="item-value">{formData.studentCategory || 'Not provided'}</span>
          </div>
          <div className="summary-item-row">
            <span className="item-label">Interested Course:</span>
            <span className="item-value">{formData.interestedCourse || 'Not provided'}</span>
          </div>
          <div className="summary-item-row">
            <span className="item-label">Learning Mode:</span>
            <span className="item-value">{formData.learningMode || 'Not provided'}</span>
          </div>
        </div>
      </div>

      <div className="consent-container">
        <div className="form-control-group">
          <div className="checkbox-control">
            <input
              type="checkbox"
              name="termsAccepted"
              checked={formData.termsAccepted}
              onChange={handleInputChange}
              className="checkbox-control-input"
            />
            <label className="checkbox-control-label">
              I agree to the <a href="#" className="terms-link">Terms and Conditions</a> of GoEducated.com <span className="required-asterisk">*</span>
            </label>
          </div>
          {errors.termsAccepted && <p className="validation-error">{errors.termsAccepted}</p>}
        </div>

        <div className="form-control-group">
          <div className="checkbox-control">
            <input
              type="checkbox"
              name="dataPrivacyAccepted"
              checked={formData.dataPrivacyAccepted}
              onChange={handleInputChange}
              className="checkbox-control-input"
            />
            <label className="checkbox-control-label">
              I consent to the collection and processing of my personal data as per the <a href="#" className="terms-link">Privacy Policy</a> <span className="required-asterisk">*</span>
            </label>
          </div>
          {errors.dataPrivacyAccepted && <p className="validation-error">{errors.dataPrivacyAccepted}</p>}
        </div>

        <div className="form-control-group">
          <div className="checkbox-control">
            <input
              type="checkbox"
              name="receiveUpdates"
              checked={formData.receiveUpdates || false}
              onChange={handleInputChange}
              className="checkbox-control-input"
            />
            <label className="checkbox-control-label">
              I would like to receive updates about courses and programs from GoEducated.com
            </label>
          </div>
          {errors.receiveUpdates && (
            <p className="validation-error">{errors.receiveUpdates}</p>
          )}
        </div>
      </div>

      <div className="note-container">
        <p className="note-content">
          <span className="note-highlight">Note:</span> Please ensure all information provided is accurate. After submission, you will receive a confirmation email with your application ID. Our admissions team will contact you within 2-3 business days.
        </p>
      </div>

      
    </div>
  );

  return (
    <Layout breadcrumbTitle={"Course Enrollment"} breadcrumbSubtitle={"Enrollment Form"}>
  <section>
    <div className="td_height_100 td_height_lg_80" />
    <div className="container">
      <div className="row td_gap_y_40">
        <div className="col-lg-6">
          <div className="td_form_card2 td_style_2 td_radius_10 td_gray_bg_5">
            <div className="td_form_card_in">
              <h2 className="td_fs_36 td_mb_20">ENROLLMENT FORM</h2>
              <hr />
              <div className="td_height_30 td_height_lg_30" />

              {/* Enrollment Form Content */}
              <div className="enrollment-form-container">
                {renderStepIndicator()}

                <form onSubmit={handleSubmit} className="enrollment-form">
                  <div
                    className="scrollable-step-content"
                    style={{
                      maxHeight: "70vh",
                      overflowY: "auto",
                      paddingRight: "10px",
                    }}
                  >
                    {currentStep === 1 && renderStep1()}
                    {currentStep === 2 && renderStep2()}
                    {currentStep === 3 && renderStep3()}
                    {currentStep === 4 && renderStep4()}
                    {currentStep === 5 && renderStep5()}
                    {currentStep === 6 && renderStep6()}
                  </div>

                  <div className="form-navigation td_mt_40">
                    {currentStep > 1 && (
                      <button
                        type="button"
                        onClick={prevStep}
                        className="td_btn td_style_2 td_radius_10 td_medium td_mr_20"
                      >
                        <span className="td_btn_in">
                          <span>Previous</span>
                        </span>
                      </button>
                    )}

                    <div className="nav-right">
                      {currentStep < 6 ? (
                        <button
                          type="button"
                          onClick={nextStep}
                          className="td_btn td_style_1 td_radius_10 td_medium"
                        >
                          <span className="td_btn_in td_white_color td_accent_bg">
                            <span>Next Step</span>
                          </span>
                        </button>
                      ) : (
                        <button
                          type="submit"
                          disabled={loading}
                          className="td_btn td_style_1 td_radius_10 td_medium"
                        >
                          <span className="td_btn_in td_white_color td_accent_bg">
                            <span>
                              {loading ? (
                                <>
                                  <div className="spinner"></div>
                                  Submitting...
                                </>
                              ) : (
                                "Submit Application"
                              )}
                            </span>
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </form>
              </div>

              {submitStatus && (
                <div className={`submission-status ${submitStatus.type === 'success' ? 'status-success' : 'status-error'} td_mt_30`}>
                  {submitStatus.type === 'success' ? (
                    <CheckCircle className="status-icon" size={24} />
                  ) : (
                    <AlertCircle className="status-icon" size={24} />
                  )}
                  <p className="status-message">{submitStatus.message}</p>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* Right Side – Image */}
        <div className="col-lg-6">
          <div className="td_sign_thumb1">
            <img
              src={loginImg}
              alt="Enrollment"
              className="w-100 td_radius_10"
            />
          </div>
        </div>
      </div>
    </div>
    <div className="td_height_50 td_height_lg_80" />
  </section>

  <style jsx>{`
    .step-indicator {
      display: flex;
      justify-content: space-between;
      margin-bottom: 40px;
      position: relative;
    }

    .step-indicator::before {
      content: '';
      position: absolute;
      top: 20px;
      left: 0;
      right: 0;
      height: 2px;
      background: #e5e7eb;
      z-index: 1;
    }

    .step {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      z-index: 2;
    }

    .step-number {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #e5e7eb;
      color: #6b7280;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      margin-bottom: 8px;
      border: 3px solid white;
    }

    .step.active .step-number {
      background: #890c25;
      color: white;
    }

    .step-label {
      font-size: 12px;
      color: #6b7280;
      font-weight: 500;
    }

    .step.active .step-label {
      color: #890c25;
    }

    .form-step {
      margin-bottom: 30px;
    }

    .form-section-title {
      font-size: 24px;
      font-weight: 600;
      color: #1f2937;
      margin-bottom: 24px;
      border-bottom: 2px solid #f3f4f6;
      padding-bottom: 12px;
    }

    .form-subsection-title {
      font-size: 18px;
      font-weight: 600;
      color: #374151;
      margin: 24px 0 16px 0;
    }

    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 20px;
    }

    .form-field {
      margin-bottom: 20px;
    }

    .form-label {
      display: block;
      font-weight: 500;
      color: #374151;
      margin-bottom: 6px;
      font-size: 14px;
    }

    .form-input-file {
      width: 100%;
      padding: 12px 16px;
      border: 2px dashed #d1d5db;
      border-radius: 8px;
      background: #f9fafb;
      cursor: pointer;
    }

    .file-hint {
      font-size: 12px;
      color: #6b7280;
      margin-top: 4px;
    }

    .file-info {
      font-size: 12px;
      color: #6b7280;
      margin-top: 4px;
      font-style: italic;
    }

    .error-message {
      color: #dc2626;
      font-size: 12px;
      margin-top: 4px;
    }

    .emergency-contact-section {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
    }

    .education-section {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
    }

    .professional-details {
      margin-top: 20px;
      padding: 20px;
      background: #f9fafb;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
    }

    .form-navigation {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e5e7eb;
    }

    .nav-right {
      margin-left: auto;
    }

    .spinner {
      display: inline-block;
      width: 16px;
      height: 16px;
      border: 2px solid #ffffff;
      border-radius: 50%;
      border-top-color: transparent;
      animation: spin 1s ease-in-out infinite;
      margin-right: 8px;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .course-info-banner {
      background: #e8f4fd;
      border: 1px solid #bee5eb;
      border-radius: 8px;
      padding: 20px;
      text-align: center;
    }

    /* Review & Submit Step Styles */
    .review-submit-step {
      max-width: 100%;
      margin: 0 auto;
    }

    .summary-container {
      background: #f8f9fa;
      border-radius: 12px;
      padding: 25px;
      margin-bottom: 30px;
      border: 1px solid #e9ecef;
    }

    .summary-items-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 16px;
    }

    .summary-item-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #f1f3f4;
    }

    .item-label {
      color: #5f6368;
      font-weight: 500;
      font-size: 14px;
      min-width: 160px;
    }

    .item-value {
      color: #2c3e50;
      font-weight: 600;
      font-size: 14px;
      text-align: right;
      flex: 1;
    }

    .consent-container {
      background: #ffffff;
      border-radius: 12px;
      padding: 25px;
      margin-bottom: 25px;
      border: 1px solid #e9ecef;
    }

    .form-control-group {
      margin-bottom: 20px;
    }

    .checkbox-control {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 15px;
    }

    .checkbox-control-input {
      width: 18px;
      height: 18px;
      margin-top: 2px;
      accent-color: #3498db;
    }

    .checkbox-control-label {
      color: #2c3e50;
      font-size: 14px;
      line-height: 1.5;
      flex: 1;
    }

    .required-asterisk {
      color: #e74c3c;
    }

    .terms-link {
      color: #3498db;
      text-decoration: none;
      font-weight: 500;
    }

    .terms-link:hover {
      text-decoration: underline;
      color: #2980b9;
    }

    .validation-error {
      color: #e74c3c;
      font-size: 12px;
      margin-top: 5px;
      margin-left: 30px;
    }

    .note-container {
      background: #e8f4fd;
      border: 1px solid #bee5eb;
      border-radius: 8px;
      padding: 20px;
      margin-bottom: 25px;
    }

    .note-content {
      color: #2c3e50;
      font-size: 14px;
      line-height: 1.5;
      margin: 0;
    }

    .note-highlight {
      color: #2c3e50;
      font-weight: 600;
    }

    .submission-status {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      border-radius: 8px;
      margin-top: 20px;
    }

    .status-success {
      background: #d4edda;
      border: 1px solid #c3e6cb;
      color: #155724;
    }

    .status-error {
      background: #f8d7da;
      border: 1px solid #f5c6cb;
      color: #721c24;
    }

    .status-icon {
      flex-shrink: 0;
    }

    .status-message {
      font-size: 14px;
      font-weight: 500;
      margin: 0;
    }

    @media (max-width: 768px) {
      .form-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }

      .step-indicator {
        flex-wrap: wrap;
        gap: 16px;
      }

      .step {
        flex: 1;
        min-width: 80px;
      }

      .summary-items-grid {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      .summary-item-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
      }

      .item-value {
        text-align: left;
      }
    }
  `}</style>
</Layout>
  );
};