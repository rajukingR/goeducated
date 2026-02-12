import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { useCourse } from "../../context/CourseContext";
import { useDispatch } from "react-redux";
import { sendEnquireForm } from "../../store/app-home/contactThunks";

export const EnquiryForm = ({ isOpen, toggle }) => {
    const { courseName } = useCourse();
    const modalRef = useRef(null);
    const dispatch = useDispatch();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [message, setMessage] = useState(null);

    // React form state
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

    // Enhanced handleSubmit that submits to both systems
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);

        // Basic validation
        if (!form.fullName || !form.email || !form.mobileNo || !form.courseOfInterest) {
            setMessage({
                type: "error",
                text: "Please fill in all required fields.",
            });
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.email)) {
            setMessage({
                type: "error",
                text: "Please enter a valid email address.",
            });
            return;
        }

        try {
            // Submit to Zoho form FIRST
            const zohoSuccess = await submitToZohoForm(form);
            
            // Then submit to Redux store regardless of Zoho success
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
                    setIsSubmitted(true);
                    
                    // Auto close after success
                    setTimeout(() => {
                        toggle();
                    }, 2000);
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
        } catch (error) {
            console.error('Submission error:', error);
            setMessage({
                type: "error",
                text: "There was an error submitting the form. Please try again.",
            });
        }
    };

    // Function to submit to Zoho form
    const submitToZohoForm = async (formData) => {
        return new Promise((resolve) => {
            console.log('Submitting to Zoho form via AJAX');

            // Create a temporary form element for Zoho submission
            const tempForm = document.createElement('form');
            tempForm.style.display = 'none';
            
            // Map your React form fields to Zoho form fields
            const fieldMapping = {
                fullName: 'Last Name',
                email: 'Email',
                mobileNo: 'Phone', 
                courseOfInterest: 'Designation',
                message: 'Description'
            };

            // Add Zoho hidden fields
            const zohoHiddenFields = {
                'xnQsjsdp': 'e849d8b91dbf60c7c1a307789641e2a254f8c7bf6bbf12c235927dca60202e6c',
                'xmIwtLD': '9c1789718cf55af49bad0feb10436e26e3a56cd20e4c72abc6de871ec0e3fb486072ab43e5746d4b1e8111cd63facc1f',
                'actionType': 'TGVhZHM=',
                'returnURL': 'null'
            };

            // Add hidden Zoho fields
            Object.entries(zohoHiddenFields).forEach(([name, value]) => {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = name;
                input.value = value;
                tempForm.appendChild(input);
            });

            // Add form data fields
            Object.entries(fieldMapping).forEach(([reactField, zohoField]) => {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = zohoField;
                input.value = formData[reactField] || '';
                tempForm.appendChild(input);
            });

            // Set form attributes for Zoho
            tempForm.method = 'POST';
            tempForm.action = 'https://crm.zoho.in/crm/WebToLeadForm';
            tempForm.enctype = 'application/x-www-form-urlencoded';

            document.body.appendChild(tempForm);

            // Submit the form
            fetch(tempForm.action, {
                method: 'POST',
                body: new FormData(tempForm),
                headers: {
                    'Accept': 'application/x-www-form-urlencoded'
                }
            })
            .then(response => {
                console.log('Zoho form submission response status:', response.status);
                document.body.removeChild(tempForm);
                
                if (response.ok) {
                    console.log('Zoho submission successful');
                    resolve(true);
                } else {
                    console.error('Zoho submission failed with status:', response.status);
                    resolve(false);
                }
            })
            .catch(error => {
                console.error('Error submitting to Zoho form:', error);
                document.body.removeChild(tempForm);
                resolve(false);
            });
        });
    };

    // Set course name from context when modal opens - FIXED VERSION
    useEffect(() => {
        if (isOpen && courseName) {
            // Set React form state
            setForm(prev => ({
                ...prev,
                courseOfInterest: courseName
            }));

            // Also set Zoho form field
            setTimeout(() => {
                const courseInput = document.querySelector('input[name="Designation"]');
                if (courseInput) {
                    courseInput.value = courseName;
                    courseInput.readOnly = true;
                    courseInput.style.backgroundColor = '#f5f5f5';
                    courseInput.style.color = '#666';
                    courseInput.style.cursor = 'not-allowed';
                    courseInput.setAttribute('data-course-value', courseName);
                }
            }, 100);
        }
    }, [isOpen, courseName]);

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

    // Handle Zoho form submission - MODIFIED VERSION
    useEffect(() => {
        const handleFormInteraction = (event) => {
            event.preventDefault();
            event.stopPropagation();

            console.log('Form interaction detected');

            // Get the form element
            const form = document.getElementById('webform1046080000000442005');
            if (!form) {
                console.error('Form not found');
                return;
            }

            // Check if Zoho validation function exists
            if (typeof window.checkMandatory1046080000000442005 === 'function') {
                console.log('Running Zoho validation');
                const isValid = window.checkMandatory1046080000000442005();

                if (isValid) {
                    console.log('Validation passed, submitting form');
                    
                    // Get form data and sync with React state
                    const formData = getFormData(form);
                    setForm(formData);
                    
                    // Submit using React's handleSubmit
                    const syntheticEvent = { preventDefault: () => {} };
                    handleSubmit(syntheticEvent);
                } else {
                    console.log('Validation failed');
                }
            } else {
                console.log('Zoho validation not found, using fallback validation');
                // Fallback validation
                if (validateFormFallback(form)) {
                    const formData = getFormData(form);
                    setForm(formData);
                    const syntheticEvent = { preventDefault: () => {} };
                    handleSubmit(syntheticEvent);
                }
            }
        };

        const getFormData = (form) => {
            const lastnameField = form.querySelector('[name="Last Name"]');
            const phoneField = form.querySelector('[name="Phone"]');
            const emailField = form.querySelector('[name="Email"]');
            const designationField = form.querySelector('[name="Designation"]');
            const descriptionField = form.querySelector('[name="Description"]');

            return {
                fullName: lastnameField ? lastnameField.value : '',
                mobileNo: phoneField ? phoneField.value : '',
                email: emailField ? emailField.value : '',
                courseOfInterest: designationField ? designationField.value : '',
                message: descriptionField ? descriptionField.value : ''
            };
        };

        const validateFormFallback = (form) => {
            const requiredFields = [
                { name: 'Last Name', label: 'Full Name' },
                { name: 'Designation', label: 'Course of Interest' },
                { name: 'Email', label: 'Email' },
                { name: 'Phone', label: 'Phone' }
            ];

            for (const field of requiredFields) {
                const fieldObj = form.querySelector(`[name="${field.name}"]`);
                if (fieldObj && fieldObj.value.trim() === '') {
                    alert(`${field.label} cannot be empty.`);
                    fieldObj.focus();
                    return false;
                }
            }

            // Validate email format
            const emailField = form.querySelector('[name="Email"]');
            if (emailField && emailField.value.trim() !== '') {
                const email = emailField.value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    alert('Please enter a valid email address.');
                    emailField.focus();
                    return false;
                }
            }

            return true;
        };

        if (isOpen) {
            // Wait a bit for the form to be rendered
            const timer = setTimeout(() => {
                const submitBtn = document.getElementById('formsubmit');
                const form = document.getElementById('webform1046080000000442005');

                console.log('Submit button found:', !!submitBtn);
                console.log('Form found:', !!form);

                if (submitBtn && form) {
                    // Remove any existing listeners to avoid duplicates
                    submitBtn.replaceWith(submitBtn.cloneNode(true));

                    // Get the new button reference
                    const newSubmitBtn = document.getElementById('formsubmit');

                    // Add click event listener
                    newSubmitBtn.addEventListener('click', handleFormInteraction, true);

                    console.log('Event listener attached to submit button');
                }
            }, 1000);

            return () => clearTimeout(timer);
        }
    }, [isOpen, handleSubmit]);

    // Reset form state when modal closes
    useEffect(() => {
        if (!isOpen) {
            setIsSubmitted(false);
            setMessage(null);
            setForm({
                fullName: "",
                email: "",
                mobileNo: "",
                courseOfInterest: "",
                message: "",
            });
        }
    }, [isOpen]);

    // Inject Zoho analytics script
    useEffect(() => {
        const script = document.createElement("script");
        script.id = "wf_anal";
        script.src = "https://crm.zohopublic.in/crm/WebFormAnalyticsServeServlet?rid=13de78aea1bb6feccf214fa8db0993ed8d93194285a5fdd98c6a7a6901ca1b55dbc810c0345adbecaab88f1add7f6740gid1aeb876a0b444e09acf85be6ce9a8c390054db646b7c07650a13e231f8b25832gidf624462bd9660979916b25b151f0c1c2220ac0589019ca0655aa61cf7a35bbc0gidb69f3832c5521368e8bb21329c0e44c6e4491b50e3d1a3b60d67af24fb50bb2c&tw=2bdd12ef7823f0372b73db9f469976605c612d078376cdb2288aecb537eba090";
        document.body.appendChild(script);

        return () => {
            const script = document.getElementById('wf_anal');
            if (script) {
                document.body.removeChild(script);
            }
        };
    }, []);

    if (!isOpen) return null;

    const formHTML = `
        <!-- Note: Modified form without inline onSubmit handler -->
<div id='crmWebToEntityForm' class='zcwf_lblLeft crmWebToEntityForm' style='background-color: white;color: black;max-width: 600px;'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
    <META HTTP-EQUIV='content-type' CONTENT='text/html;charset=UTF-8'>
    <form id='webform1046080000000442005' action='https://crm.zoho.in/crm/WebToLeadForm' name='WebToLeads1046080000000442005' method='POST' accept-charset='UTF-8'>
        <input type='text' style='display:none;' name='xnQsjsdp' value='e849d8b91dbf60c7c1a307789641e2a254f8c7bf6bbf12c235927dca60202e6c'>
        <input type='hidden' name='zc_gad' id='zc_gad' value=''>
        <input type='text' style='display:none;' name='xmIwtLD' value='9c1789718cf55af49bad0feb10436e26e3a56cd20e4c72abc6de871ec0e3fb486072ab43e5746d4b1e8111cd63facc1f'>
        <input type='text' style='display:none;' name='actionType' value='TGVhZHM='>
        <input type='text' style='display:none;' name='returnURL' value='null'>
        
        <style>
            /* Your existing CSS styles here */
            html,body{margin: 0px;font-family: 'Arial', sans-serif;}
            .formsubmit.zcwf_button{color: white !important;background: transparent linear-gradient(0deg, #890c25 0%, #890c25 100%);border: none !important;padding: 12px 30px !important;border-radius: 6px !important;font-size: 16px !important;font-weight: 600;cursor: pointer;transition: all 0.3s ease;}
            .formsubmit.zcwf_button{background: transparent linear-gradient(0deg, #890c25 0%, #890c25 100%) !important;transform: translateY(-2px);box-shadow: 0 4px 12px rgba(2, 121, 255, 0.3) !important;}
            #crmWebToEntityForm.zcwf_lblLeft{width: 100%;padding: 30px;margin: 0 auto;box-sizing: border-box;background: white;border-radius: 12px;box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);border: 1px solid #e1e5e9;}
            #crmWebToEntityForm.zcwf_lblLeft *{width: 100%;box-sizing: border-box;}
            #crmWebToEntityForm {text-align: left;}
            #crmWebToEntityForm *{direction: ltr;}
            .zcwf_lblLeft .zcwf_title{word-wrap: break-word;padding: 0px 6px 20px;font-weight: bold;font-size: 28px;color: #1a365d;text-align: center;padding-bottom: 15px;margin-bottom: 10px;}
            .zcwf_lblLeft .zcwf_col_lab{width: 30%;word-break: break-word;padding: 0px 6px 0px;margin-right: 10px;margin-top: 5px;float: left;min-height: 1px;font-weight: 600;color: #2d3748;font-size: 14px;}
            .zcwf_lblLeft .zcwf_col_fld{float: left;width: 100%;padding: 0px 6px 0px;position: relative;margin-top: 5px;}
            .zcwf_lblLeft .zcwf_col_fld input[type="text"], .zcwf_lblLeft .zcwf_col_fld textarea{width: 100%;border: 2px solid #e1e5e9 !important;resize: vertical;border-radius: 8px;padding: 12px 15px;font-size: 14px;transition: all 0.3s ease;background: #f8fafc;font-family: Arial, sans-serif;}
            .zcwf_lblLeft .zcwf_col_fld input[type="text"]:focus, .zcwf_lblLeft .zcwf_col_fld textarea:focus {border-color: #890c25 !important;background: white;box-shadow: 0 0 0 3px rgba(2, 121, 255, 0.1);outline: none;}
            .zcwf_lblLeft .zcwf_col_fld input[type="text"]:disabled {background: #f5f5f5 !important;color: #666 !important;cursor: not-allowed !important;border-color: #d1d5db !important;}
            .zcwf_lblLeft .zcwf_row {margin: 15px 0px;}
            .zcwf_lblLeft .zcwf_row:after, .zcwf_lblLeft .zcwf_col_fld:after{content: '';display: table;clear: both;}
            .zcwf_lblLeft .zcwf_button{font-size: 14px;color: #64748b;border: 2px solid #e1e5e9;padding: 12px 25px;border-radius: 6px;cursor: pointer;background: white;transition: all 0.3s ease;margin-right: 10px;}
            .zcwf_lblLeft .zcwf_button:hover {background: #f8fafc;border-color: #0279FF;color: #0279FF;}
            .button-container {gap: 12px;justify-content: flex-start;margin-top: 20px;padding-left: 6px;}
            @media all and (max-width: 600px){.zcwf_lblLeft .zcwf_col_lab, .zcwf_lblLeft .zcwf_col_fld{width: auto;float: none !important;}.zcwf_lblLeft .zcwf_col_help {width: 40%;}.button-container {flex-direction: column;}.zcwf_lblLeft .zcwf_button,.formsubmit.zcwf_button {width: 100%;margin-right: 0;}}
        </style>

        <div class='zcwf_title' style='max-width: 600px;color: black; font-family:Arial;'>Enquiry Form</div>
        
        <div class='zcwf_row'>
            <div class='zcwf_col_lab' style='font-size:12px; font-family: Arial;'>
                <label for='Last_Name'>Full Name<span style='color:red;'>*</span></label>
            </div>
            <div class='zcwf_col_fld'>
                <input type='text' id='Last_Name' aria-required='true' aria-label='Last Name' name='Last Name' aria-valuemax='80' maxlength='80'>
                <div class='zcwf_col_help'></div>
            </div>
        </div>
        
        <div class='zcwf_row'>
            <div class='zcwf_col_lab' style='font-size:12px; font-family: Arial;'>
                <label for='Phone'>Phone<span style='color:red;'>*</span></label>
            </div>
            <div class='zcwf_col_fld'>
                <input type='text' id='Phone' aria-required='true' aria-label='Phone' name='Phone' aria-valuemax='30' maxlength='30'>
                <div class='zcwf_col_help'></div>
            </div>
        </div>
        
        <div class='zcwf_row'>
            <div class='zcwf_col_lab' style='font-size:12px; font-family: Arial;'>
                <label for='Email'>Email<span style='color:red;'>*</span></label>
            </div>
            <div class='zcwf_col_fld'>
                <input type='text' ftype='email' autocomplete='false' id='Email' aria-required='true' aria-label='Email' name='Email' aria-valuemax='100' crmlabel='' maxlength='100' required>
                <div class='zcwf_col_help'></div>
            </div>
        </div>
        
<div class='zcwf_row'>
    <div class='zcwf_col_lab' style='font-size:12px; font-family: Arial;'>
        <label for='Designation'>Course of Interest<span style='color:red;'>*</span></label>
    </div>
    <div class='zcwf_col_fld'>
        <input 
            type='text' 
            id='Designation' 
            aria-required='true' 
            aria-label='Designation' 
            name='Designation' 
            aria-valuemax='100' 
            maxlength='100'
            data-course-field="true"
        >
        <div class='zcwf_col_help'></div>
    </div>
</div>
        
        <div class='zcwf_row'>
            <div class='zcwf_col_lab' style='font-size:12px; font-family: Arial;'>
                <label for='Description'>Description</label>
            </div>
            <div class='zcwf_col_fld'>
                <textarea style="font-family: Arial, sans-serif;" aria-multiline="true" id="Description" aria-required="false" aria-label="Description" name="Description"></textarea>
                <div class='zcwf_col_help'></div>
            </div>
        </div>
        
        <input type='text' type='hidden' style='display: none;' name='aG9uZXlwb3Q' value=''/>
        
        <div class='zcwf_row'>
            <div class='zcwf_col_lab'></div>
            <div class='zcwf_col_fld'>
                <input type='button' id='formsubmit' role='button' class='formsubmit zcwf_button' value='Submit' aria-label='Submit' title='Submit'>
            </div>
        </div>
        
        <script>
            // Make functions globally available
            window.validateEmail1046080000000442005 = function() {
                var form = document.forms['WebToLeads1046080000000442005'];
                var emailFld = form.querySelectorAll('[ftype=email]');
                var i;
                for(i = 0; i < emailFld.length; i++) {
                    var emailVal = emailFld[i].value;
                    if((emailVal.replace(/^\\s+|\\s+$/g,'')).length != 0) {
                        var atpos = emailVal.indexOf('@');
                        var dotpos = emailVal.lastIndexOf('.');
                        if(atpos < 1 || dotpos < atpos + 2 || dotpos + 2 >= emailVal.length) {
                            alert('Please enter a valid email address.');
                            emailFld[i].focus();
                            return false;
                        }
                    }
                }
                return true;
            };

            window.checkMandatory1046080000000442005 = function() {
                var mndFileds = new Array('Last Name', 'Designation', 'Email', 'Phone');
                var fldLangVal = new Array('Full Name', 'Course of Interest', 'Email', 'Phone');
                for(i = 0; i < mndFileds.length; i++) {
                    var fieldObj = document.forms['WebToLeads1046080000000442005'][mndFileds[i]];
                    if(fieldObj) {
                        if(((fieldObj.value).replace(/^\\s+|\\s+$/g,'')).length == 0) {
                            if(fieldObj.type == 'file') {
                                alert('Please select a file to upload.');
                                fieldObj.focus();
                                return false;
                            }
                            alert(fldLangVal[i] + ' cannot be empty.');
                            fieldObj.focus();
                            return false;
                        } else if(fieldObj.nodeName == 'SELECT') {
                            if(fieldObj.options[fieldObj.selectedIndex].value == '-None-') {
                                alert(fldLangVal[i] + ' cannot be none.');
                                fieldObj.focus();
                                return false;
                            }
                        } else if(fieldObj.type == 'checkbox') {
                            if(fieldObj.checked == false) {
                                alert('Please accept ' + fldLangVal[i]);
                                fieldObj.focus();
                                return false;
                            }
                        }
                    }
                }
                if(!window.validateEmail1046080000000442005()) {
                    return false;
                }
                return true;
            };
        </script>
    </form>
</div>
    `;

    const successMessageHTML = `
        <div style="text-align: center; padding: 40px 20px;">
            <div style="color: #22c55e; font-size: 48px; margin-bottom: 20px;">✓</div>
            <h2 style="color: #1a365d; margin-bottom: 16px;">Thank You!</h2>
            <p style="color: #4a5568; font-size: 16px; line-height: 1.5;">
                Your enquiry has been submitted successfully. We will get back to you shortly.
            </p>
            <button 
                onclick="window.location.reload()" 
                style="
                    background: #890c25;
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 6px;
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    margin-top: 20px;
                "
            >
                Close
            </button>
        </div>
    `;

    return (
        <div className="enquire-modal-overlay">
            <div className="enquire-modal" ref={modalRef}>
                <button className="enquire-modal-close" onClick={toggle}>
                    ✕
                </button>
                {isSubmitted ? (
                    <div dangerouslySetInnerHTML={{ __html: successMessageHTML }} />
                ) : (
                    <div
                        className="zoho-form-container"
                        dangerouslySetInnerHTML={{ __html: formHTML }}
                    />
                )}
            </div>
        </div>
    );
};