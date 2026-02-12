import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCoursesPreviewByCategory } from "../../store/app-home/courses/homeCoursesTabThunks";
import { clearCoursesState } from "../../store/app-home/courses/homeCoursesTabSlice";
import { CoursesOneItem } from "./CoursesOneItem";
import { Link } from "react-router-dom";
const categories = [
  { short: "Professional Certification", full: "AI Certification" },
  { short: "Certification", full: "Certification" },

  { short: "Foundation", full: "Foundation" },
  { short: "Competitive", full: "Competitive" },
  { short: "Diploma Course", full: "Diploma" },
  { short: "U G Diploma", full: "Under Graduation Diploma" },
  { short: "Post Graduate Diploma Course", full: "Post Graduation Diploma" },
  { short: "Bachelor Degree", full: "Graduate" },
  { short: "Master Degree", full: "Post Graduation" },
  { short: "master-of-arts", full: "Master Of Arts" },
  { short: "Study Abroad", full: "Study Abroad" },
  { short: "Counselling", full: "Counselling" },

];

export const CoursesOne = () => {
  const dispatch = useDispatch();
  const [activeCategory, setActiveCategory] = useState("Professional Certification");

  const { courses, showViewAll, loading, error } = useSelector(
    (state) => state.homeCourseTab
  );

  useEffect(() => {
    dispatch(clearCoursesState);

    dispatch(fetchCoursesPreviewByCategory(activeCategory.toLowerCase(), 6));
  }, [dispatch, activeCategory]);

  return (
    <section className="td_gray_bg_3">
      <div className="td_height_60 td_height_lg_75" />
      <div className="container">
        <div
          className="td_section_heading td_style_1 text-center wow fadeInUp"
          data-wow-duration="1s"
          data-wow-delay="0.15s"
        >
          <p className="td_section_subtitle_up td_fs_18 td_semibold td_spacing_1 td_mb_10 text-uppercase td_accent_color">
            Popular Courses
          </p>
          <h2 className="td_section_title td_fs_48 mb-0">Academic Courses</h2>
        </div>

        <div className="td_height_30 td_height_lg_30" />

        {/* Tabs */}
        <div className="td_tabs">
          <ul
            className="td_tab_links td_style_1 td_mp_0 td_fs_20 td_medium td_heading_color wow fadeInUp"
            data-wow-duration="1s"
            data-wow-delay="0.2s"
          >
            {categories.map((category, index) => (
              <li
                key={index}
                className={activeCategory === category.short ? "active" : ""}
              >
                <Link
                  className="td_btn td_style_2c td_type_3 td_radius_30 td_medium"
                  onClick={() => setActiveCategory(category.short)}
                >
                  {category.full}
                </Link>
              </li>
            ))}
          </ul>


          <div className="td_height_50 td_height_lg_50" />

          <div className="td_tab_body">
            <div className="td_tab active" id="tab_dynamic">
              <div className="row td_gap_y_24">
                {loading ? (
                  <p>
                    <span class="loader"></span>
                  </p>
                ) : error ? (
                  <p className="text-danger">{error}</p>
                ) : courses.length === 0 ? (
                  <div className="flex-centre-c">
                    <div className="td_fs_16 td_medium td_p td_bg_color td_radius_3 td_heading_color">
                      Courses Coming soon
                    </div>
                  </div>
                ) : (
                  courses.map((course, idx) => (
                    <div
                      key={idx}
                      className="col-lg-4 col-md-6 wow fadeInUp"
                      data-wow-duration="1s"
                      data-wow-delay="0.2s"
                    >
                      <CoursesOneItem {...course} />
                    </div>
                  ))
                )}
                {showViewAll && (
                  <div className="td_btn_box_in text-center custom_top_btn">
                    <Link
                      to={`/courses-by-category-g/${activeCategory.toLowerCase()}`}
                      className="btn-with-icon"
                    >
                      <span>View all courses</span>
                      <svg
                        width="24"
                        height="20"
                        viewBox="0 0 19 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M15.1575 4.34302L3.84375 15.6567"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                        <path
                          d="M15.157 11.4142C15.157 11.4142 16.0887 5.2748 15.157 4.34311C14.2253 3.41142 8.08594 4.34314 8.08594 4.34314"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </Link>

                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="td_height_50 td_height_lg_80" />
    </section>
  );
};
