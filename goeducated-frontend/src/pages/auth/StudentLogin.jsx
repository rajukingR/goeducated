import React, { useState } from "react";
import { Layout } from "../../layouts/Layout";
import { Link, useNavigate } from "react-router-dom";
import loginImg from "../../assets/img/others/login.png";
import { useDispatch, useSelector } from "react-redux";
import { studentLoginAsync } from "../../store/app-home/registrationThunks";

export const StudentLogin = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.register);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleStudentLogin = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      return;
    }

    const result = await dispatch(studentLoginAsync(formData));
    if (result.success) {
      navigate("/dashboard"); // Redirect after login success
    }
  };

  return (
      <section>
        <div className="td_height_120 td_height_lg_80" />
        <div className="container">
          <div className="row td_gap_y_40">
            <div className="col-lg-6">
              <div className="td_form_card td_style_1 td_radius_10 td_gray_bg_5">
                <div className="td_form_card_in">
                  <h2 className="td_fs_36 td_mb_20">STUDENT LOGIN</h2>
                  <hr />
                  <div className="td_height_30 td_height_lg_30" />

                  <input
                    type="email"
                    name="email"
                    className="td_form_field td_mb_20 td_medium td_white_bg"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <input
                    type="password"
                    name="password"
                    className="td_form_field td_mb_20 td_medium td_white_bg"
                    placeholder="Password *"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  {error && (
                    <p className="text-danger td_mb_20">
                      {error}
                    </p>
                  )}

                  <div className="td_form_card_bottom td_mb_25">
                    <button
                      onClick={handleStudentLogin}
                      disabled={loading}
                      className="td_btn td_style_1 td_radius_10 td_medium"
                    >
                      <span className="td_btn_in td_white_color td_accent_bg">
                        <span>{loading ? "Logging In..." : "Login"}</span>
                      </span>
                    </button>
                  </div>

                  <div className="td_mb_15">
                    <Link to="/forgot-password" className="td_fs_16 td_primary_color">
                      Forgot Password?
                    </Link>
                  </div>

                  <p className="td_form_card_text td_fs_20 td_medium td_heading_color mb-0">
                    Don't Have an Account? <Link to="/student-signup">Sign up</Link>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="td_sign_thumb">
                <img
                  src={loginImg}
                  alt="Student Login"
                  className="w-100 td_radius_10"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="td_height_120 td_height_lg_80" />
      </section>
  );
};