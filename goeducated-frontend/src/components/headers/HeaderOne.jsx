// src/components/header/HeaderOne.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HeaderSearch } from "./HeaderSearch";
import { HeaderLanguage } from "./HeaderLanguage";
import { HeaderSidebar } from "./HeaderSidebar";
import { useMobilemenu } from "../../lib/hooks/useMobilemenu";
import { useStickyHeader } from "../../lib/hooks/useStickyHeader";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/app-home/registrationSlice";
import { ModalPortal } from "../courses/ModalPortal";
import { SigninModal } from "../courses/SigninModal";
import { SignupModal } from "../courses/SignupModal";
import { StudentRegisterModal } from "../courses/StudentRegisterModal";
import Logo from "../../assets/img/gologo.png";

export const HeaderOne = () => {
  useMobilemenu();
  useStickyHeader();

  const { isAuthenticated, user } = useSelector((state) => state.register);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };


  const [showSidebar, setShowSidebar] = useState(false);
  const toggleSidebar = () => setShowSidebar((v) => !v);

  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const dropdownRef = useRef(null);

  const toggleUserDropdown = () => {
    setShowUserDropdown((prev) => !prev);
  };


  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowUserDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // 🔹 Signin / Signup Popups
  const [isSigninPopupOpen, setIsSigninPopupOpen] = useState(false);
  const toggleSigninPopup = () => setIsSigninPopupOpen(!isSigninPopupOpen);

  const [isSignupPopupOpen, setIsSignupPopupOpen] = useState(false);
  const toggleSignupPopup = () => setIsSignupPopupOpen(!isSignupPopupOpen);

  // 🔹 NEW: Functions to switch between modals
  const openSignupFromSignin = () => {
    setIsSigninPopupOpen(false);
    setIsSignupPopupOpen(true);
  };

  const openSigninFromSignup = () => {
    setIsSignupPopupOpen(false);
    setIsSigninPopupOpen(true);
  };

  // 🔹 Student Register Popup
  const [isStudentRegisterOpen, setStudentRegisterOpen] = useState(false);
  const toggleStudentRegisterPopup = () => setStudentRegisterOpen(!isStudentRegisterOpen);

  // 🔹 Handle Student Registration Click
  const handleStudentRegistrationClick = (e) => {
    e.preventDefault();
    if (isAuthenticated) {
      toggleStudentRegisterPopup();
    } else {
      toggleSignupPopup();
    }
  };

  return (
    <>
      <header className="td_site_header td_style_1 td_type_3 td_sticky_header td_medium td_heading_color">
        <div className="td_main_header">
          <div className="container-fluid">
            <div className="td_main_header_in">
              {/* left */}
              <div className="td_main_header_left">
                <Link className="td_site_branding" to="/">
                  <img src={Logo} alt="Logo" />
                </Link>

                <div className="td_header_social_btns">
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

              {/* center */}
              <div className="td_main_header_center">
                <nav className="td_nav">
                  <div className="td_nav_list_wrap">
                    <div className="td_nav_list_wrap_in">
                      {/* left nav */}
                      <ul className="td_nav_list">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>

                        <li className="menu-item-has-children">
                          <Link to="/">Courses</Link>
                          <ul>
                            <li><Link to="/all-courses-grid">All Courses</Link></li>
                            <li><Link to="/courses-by-category-g/counselling">Counselling</Link></li>
                            <li><Link to="/courses-by-category-g/ai-certification">AI Certification</Link></li>
                            <li><Link to="/courses-by-category-g/certification">Certification</Link></li>
                            <li><Link to="/courses-by-category-g/foundation">Foundation</Link></li>
                            <li><Link to="/courses-by-category-g/competitive">Competitive</Link></li>
                            <li><Link to="/courses-by-category-g/counselling">Counselling</Link></li>

                            <li><Link to="/courses-by-category-g/diploma">Diploma</Link></li>
                            <li><Link to="/courses-by-category-g/under-graduation-diploma">Under Graduation Diploma</Link></li>
                            <li><Link to="/courses-by-category-g/post-graduation-diploma">Post Graduation Diploma</Link></li>
                            <li><Link to="/courses-by-category-g/graduate">Graduate</Link></li>
                            <li><Link to="/courses-by-category-g/post-graduate">Post Graduate</Link></li>
                            <li><Link to="/courses-by-category-g/master-of-arts">Master Of Arts</Link></li>
                            <li><Link to="/courses-by-category-g/sa">Study Abroad</Link></li>
                          </ul>
                        </li>
                      </ul>

                      {/* Center logo */}
                      <Link className="td_site_branding" to="/">
                        <img src={Logo} alt="Logo" style={{ height: "60px" }} />
                      </Link>

                      {/* right nav */}
                      <ul className="td_nav_list">
                        {/* <li className="menu-item-has-children td_mega_menu">
                          <Link to="#">Pages</Link>
                          <ul className="td_mega_wrapper">
                            <li className="menu-item-has-children">
                              <h4>Inner Pages</h4>
                              <ul>
                                <li><Link to="/event">Upcoming Event</Link></li>
                                <li><Link to="/event-details">Event Details</Link></li>
                                <li><Link to="/team-members">Team Members</Link></li>
                                <li><Link to="/team-member-details">Team Details</Link></li>
                              </ul>
                            </li>
                            <li className="menu-item-has-children">
                              <h4>Inner Pages</h4>
                              <ul>
                                <li>
                                  <a href="#" onClick={handleStudentRegistrationClick}>
                                    Students Registrations
                                  </a>
                                </li>
                              </ul>
                            </li>
                            <li className="menu-item-has-children">
                              <h4>Shop Pages</h4>
                              <ul>
                                <li><Link to="/faqs">Faqs</Link></li>
                                <li><Link to="/cart">Cart</Link></li>
                                <li><Link to="/checkout">Checkout</Link></li>
                                <li><Link to="/error">Error</Link></li>
                              </ul>
                            </li>
                          </ul>
                        </li> */}

                        <li><Link to="/contact">Contact</Link></li>

                        {(!isAuthenticated || !user) && (
                          <li>
                            <a href="#" onClick={(e) => { e.preventDefault(); toggleSigninPopup(); }}>Sign In</a>

                          </li>
                        )}

                        {isAuthenticated && (
                          <li><Link to="/student-login">Dashboard</Link></li>
                        )}

                      </ul>
                    </div>
                  </div>
                </nav>
              </div>

              {/* right */}
              <div className="td_main_header_right">

                {(!isAuthenticated || !user) && (
                  <div className="position-relative td_language_wrap">
                    <HeaderLanguage />
                  </div>
                )}


                <div className="position-relative">
                  <HeaderSearch />
                </div>

                <button className="td_hamburger_btn" onClick={toggleSidebar} />

                {isAuthenticated && user && (
                  <div className="td_user_profile_wrap" ref={dropdownRef}>
                    <div className="td_user_profile" onClick={toggleUserDropdown}>
                      <span className="td_user_icon">
                        <i className="fa-solid fa-user"></i>
                      </span>
                      <span className="td_user_name">{user.fullName}</span>
                    </div>

                    {showUserDropdown && (
                      <ul className="td_user_dropdown">
                        <li>
                          <button onClick={handleLogout}>Logout</button>

                        </li>
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <HeaderSidebar showSidebar={showSidebar} toggleSidebar={toggleSidebar} />

      {/* Signup Modal */}
      {isSignupPopupOpen && (
        <ModalPortal>
          <SignupModal
            isOpen={isSignupPopupOpen}
            toggle={toggleSignupPopup}
            openSignin={openSigninFromSignup} // ✅ Pass this function
          />
        </ModalPortal>
      )}

      {/* Signin Modal */}
      {isSigninPopupOpen && (
        <ModalPortal>
          <SigninModal
            isOpen={isSigninPopupOpen}
            toggle={toggleSigninPopup}
            openSignup={openSignupFromSignin} // ✅ Pass this function
          />
        </ModalPortal>
      )}

      {/* ✅ Student Registration Modal */}
      {isStudentRegisterOpen && (
        <ModalPortal>
          <StudentRegisterModal
            isOpen={isStudentRegisterOpen}
            toggle={toggleStudentRegisterPopup}
          />
        </ModalPortal>
      )}
    </>
  );
};





///// src/components/headers/HeaderOne.jsx 22-10-2025


// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { HeaderSearch } from "./HeaderSearch";
// import { HeaderLanguage } from "./HeaderLanguage";
// import { HeaderSidebar } from "./HeaderSidebar";
// import { useMobilemenu } from "../../lib/hooks/useMobilemenu";
// import { useStickyHeader } from "../../lib/hooks/useStickyHeader";
// import { useDispatch, useSelector } from "react-redux";
// import { logout } from "../../store/app-home/registrationSlice"; // import logout
// import { useNavigate } from "react-router-dom";

// // import Logo from "../../assets/img/logo.svg";
// import Logo from "../../assets/img/gologo.png";

// export const HeaderOne = () => {
//   useMobilemenu();
//   useStickyHeader();

//   const { isAuthenticated, user } = useSelector((state) => state.register);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();


//   const [showSidebar, setShowSidebar] = useState(false);
//   const toggleSidebar = () => setShowSidebar((v) => !v);
//   const [showUserDropdown, setShowUserDropdown] = useState(false);
//   const toggleUserDropdown = () => setShowUserDropdown(prev => !prev);



//   const handleStudentRegistrationClick = (e) => {
//     e.preventDefault(); // prevent default link behavior
//     if (isAuthenticated) {
//       navigate("/students-registrations");
//     } else {
//       navigate("/signup");
//     }
//   };


//   return (
//     <>
//       <header className="td_site_header td_style_1 td_type_3 td_sticky_header td_medium td_heading_color">
//         <div className="td_main_header">
//           <div className="container-fluid">
//             <div className="td_main_header_in">
//               {/* left */}
//               <div className="td_main_header_left">
//                 <Link className="td_site_branding" to="/">
//                   <img src={Logo} alt="Logo" />
//                 </Link>

//                 <div className="td_header_social_btns">
//                   <a
//                     href="https://www.facebook.com/share/1Er4MQsis5/"
//                     target="_blank"
//                     className="td_center"
//                   >
//                     <i className="fa-brands fa-facebook-f"></i>
//                   </a>
//                   <a
//                     href="https://www.instagram.com/go.educated/"
//                     target="_blank"
//                     className="td_center"
//                   >
//                     <i className="fa-brands fa-instagram"></i>
//                   </a>

//                   <a
//                     href="https://www.youtube.com/@goeducated"
//                     target="_blank"
//                     className="td_center"
//                   >
//                     <i className="fa-brands fa-youtube"></i>
//                   </a>
//                 </div>
//               </div>

//               <div className="td_main_header_center">
//                 <nav className="td_nav">
//                   <div className="td_nav_list_wrap">
//                     <div className="td_nav_list_wrap_in">
//                       {/* first three */}
//                       <ul className="td_nav_list">
//                         <li>
//                           <Link to="/">Home</Link>
//                         </li>
//                         <li>
//                           <Link to="/about">About</Link>
//                         </li>

//                         <li className="menu-item-has-children">
//                           <Link to="/">Courses</Link>
//                           <ul>
//                             <li>
//                               <Link to="/all-courses-grid">All Courses</Link>
//                             </li>

//                             <li>
//                               <Link to="/courses-by-category-g/counselling">
//                                 Counselling
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-by-category-g/foundation">
//                                 Foundation
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-by-category-g/competitive">
//                                 Competitive
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-by-category-g/certification">
//                                 Certification
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-by-category-g/diploma">
//                                 Diploma
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-by-category-g/under-graduation-diploma">
//                                 Under Graduation Diploma
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-by-category-g/post-graduation-diploma">
//                                 Post Graduation Diploma
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-by-category-g/graduate">
//                                 Graduate
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-by-category-g/post-graduate">
//                                 Post Graduate
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-by-category-g/master-of-arts">
//                                 Master Of Arts
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-by-category-g/sa">
//                                 Study Abroad
//                               </Link>
//                             </li>
//                           </ul>
//                           {/* <ul>
//                             <li>
//                               <Link to="/courses-grid-view">
//                                 Courses Grid View
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-list-view">
//                                 Courses List View
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/courses-grid-with-sidebar">
//                                 Courses Grid With Sidebar
//                               </Link>
//                             </li>
//                             <li>
//                               <Link to="/course-details">Course Details</Link>
//                             </li>
//                           </ul> */}
//                         </li>
//                       </ul>

//                       <Link className="td_site_branding" to="/">
//                         <img src={Logo} alt="Logo" style={{ height: "60px" }} />
//                       </Link>

//                       {/* last three */}
//                       <ul className="td_nav_list">
//                         <li className="menu-item-has-children td_mega_menu">
//                           <Link to="#">Pages</Link>
//                           <ul className="td_mega_wrapper">
//                             <li className="menu-item-has-children">
//                               <h4>Inner Pages</h4>
//                               <ul>
//                                 <li>
//                                   <Link to="/event">Upcoming Event</Link>
//                                 </li>
//                                 <li>
//                                   <Link to="/event-details">Event Details</Link>
//                                 </li>
//                                 <li>
//                                   <Link to="/team-members">Team Members</Link>
//                                 </li>
//                                 <li>
//                                   <Link to="/team-member-details">
//                                     Team Details
//                                   </Link>
//                                 </li>
//                               </ul>
//                             </li>
//                             <li className="menu-item-has-children">
//                               <h4>Inner Pages</h4>
//                               <ul>
//                                 <li>
//                                   <a href="#" onClick={handleStudentRegistrationClick}>
//                                     Students Registrations
//                                   </a>
//                                 </li>




//                               </ul>
//                             </li>
//                             <li className="menu-item-has-children">
//                               <h4>Shop Pages</h4>
//                               <ul>
//                                 <li>
//                                   <Link to="/faqs">Faqs</Link>
//                                 </li>
//                                 <li>
//                                   <Link to="/cart">Cart</Link>
//                                 </li>
//                                 <li>
//                                   <Link to="/checkout">Checkout</Link>
//                                 </li>
//                                 <li>
//                                   <Link to="/error">Error</Link>
//                                 </li>
//                               </ul>
//                             </li>
//                           </ul>
//                         </li>

//                         <li>
//                           <Link to="/contact">Contact</Link>
//                         </li>

//                         {(!isAuthenticated || !user) && (
//                           <>
//                             <li>
//                               <Link to="/signup">Sign Up</Link>
//                               <ul>
//                                 <li>
//                                   <Link to="/signup">Sign Up</Link>
//                                 </li>
//                                 <li>
//                                   <Link to="/signin">Sign In</Link>
//                                 </li>
//                                 <a href="#" onClick={handleStudentRegistrationClick}>
//                                     Students Registrations
//                                   </a>
//                               </ul>
//                             </li>
//                           </>
//                         )}

//                       </ul>
//                     </div>
//                   </div>
//                 </nav>
//               </div>

//               {/* right */}
//               <div className="td_main_header_right">
//                 {/* lang dropdown */}
//                 <div className="position-relative td_language_wrap">
//                   <HeaderLanguage />
//                 </div>

//                 <div className="position-relative">
//                   <HeaderSearch />
//                 </div>

//                 <button className="td_hamburger_btn" onClick={toggleSidebar} />

//                 {isAuthenticated && user && (
//                   <div className="td_user_profile_wrap" onClick={toggleUserDropdown}>
//                     <div className="td_user_profile">
//                       <span className="td_user_icon">
//                         <i className="fa-solid fa-user"></i>
//                       </span>
//                       <span className="td_user_name">{user.fullName}</span>
//                     </div>

//                     {showUserDropdown && (
//                       <ul className="td_user_dropdown">
//                         <li>
//                           <button onClick={() => dispatch(logout())}>Logout</button>
//                         </li>
//                       </ul>
//                     )}
//                   </div>
//                 )}

//               </div>

//             </div>
//           </div>
//         </div>
//       </header>

//       <HeaderSidebar showSidebar={showSidebar} toggleSidebar={toggleSidebar} />
//     </>
//   );
// };
