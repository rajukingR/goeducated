import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import userIcon from "../../assets/img/icons/user_3.svg";
import bookIcon from "../../assets/img/icons/book.svg";
import { fetchRelatedCourses } from "../../store/app-home/courses/relatedCoursesThunks";
import { clearCoursesState } from "../../store/app-home/courses/relatedCoursesSlice";
const baseURL = import.meta.env.VITE_B_END;



export const CouresesNine = ({ category, courseId }) => {

  const dispatch = useDispatch();

  const { courses, loading, error } = useSelector(
    (state) => state.relatedCourses
  );

  useEffect(() => {
    dispatch(clearCoursesState());
    if (category && courseId) {
      dispatch(fetchRelatedCourses(category, 3, courseId));
    }
  }, [dispatch]);

  return (

    <section>
      <div className="td_height_60 td_height_lg_60" />
      <div className="container">
        <h2 className="td_fs_48 td_mb_50">Courses you May Like</h2>

        <div className="row td_gap_y_30 td_row_gap_30">
          {courses.map((course, index) => (
            <div key={course._id} className="col-lg-4 col-md-6">
              <div className="td_card td_style_3 d-block td_radius_10">
                <span className="td_card_label td_accent_bg td_white_color">
                  {course.label}
                </span>
                <Link to={`/course-details/${course._id}`} className="td_card_thumb">
                  <img
                    src={
                      course.courseThumbnail
                        ? `${baseURL}/uploads/images/${course.courseThumbnail}`
                        : '/default-thumbnail.jpg' // optional fallback image
                    }
                    alt={course.courseName}
                    style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px' }}
                  />


                </Link>
                <div className="td_card_info td_white_bg">
                  <div className="td_card_info_in">

                    {course.courseCategory == "foundation" ||
                      course.courseCategory == "competitive" ||
                      course.courseCategory == "certification" ? (
                      <div>
                        <ul className="td_card_meta td_mp_0 td_fs_18 td_medium td_heading_color">
                          <li>
                            <img src={userIcon} alt="User icon" />
                            <span className="td_opacity_7">{course.courseSeats} Seats</span>
                          </li>
                        </ul>
                      </div>
                    ) : (
                      <div>
                        <ul className="td_card_meta td_mp_0 td_fs_18 td_medium td_heading_color">
                          <li>
                            <img src={userIcon} alt="User icon" />
                            <span className="td_opacity_7">{course.courseSeats} Seats</span>
                          </li>
                          <li>
                            <img src={bookIcon} alt="Book icon" />
                            <span className="td_opacity_7">{course.courseSemesters} Semesters</span>
                          </li>
                        </ul>
                      </div>
                    )}
                    <Link
                      to="/courses-grid-with-sidebar"
                      className="td_card_category td_fs_14 td_bold td_heading_color td_mb_14"
                    >
                      <span> {course.courseCategory.charAt(0).toUpperCase() + course.courseCategory.slice(1)}</span>
                    </Link>
                    <h2 className="td_card_title td_fs_24 td_mb_16">
                      <Link to={`/course-details/${course._id}`}>{course.courseName}</Link>
                    </h2>
                    <p className="td_card_subtitle td_heading_color td_opacity_11 td_mb_20">
                      {course.subCategories}
                    </p>
                    <p className="td_card_subtitle td_heading_color td_opacity_7 td_mb_20">
                      {course.courseShortDescription}
                    </p>
                    <div className="td_card_review">
  <div className="td_rating">
    {[1, 2, 3, 4, 5].map((star) => {
      const rating = parseFloat(course.popular) || 0;
      if (rating >= star) {
        // full star
        return <i key={star} className="fa-solid fa-star td_star_filled"></i>;
      } else if (rating >= star - 0.5) {
        // half star
        return <i key={star} className="fa-solid fa-star-half-stroke td_star_half"></i>;
      } else {
        // empty star
        return <i key={star} className="fa-regular fa-star td_star_empty"></i>;
      }
    })}
  </div>

  <span className="td_heading_color td_opacity_5 td_medium">
    ({course.popular || 0}/5 Ratings)
  </span>
</div>

                    <div className="td_card_btn">
                      <a
                        href={`/course-details/${course._id}`}
                        className="td_btn td_style_1 td_radius_10 td_medium"
                        onClick={(e) => {
                          e.preventDefault();
                          window.location.href = `/course-details/${course._id}`;
                        }}
                      >
                        <span className="td_btn_in td_white_color td_accent_bg">
                          <span>View Program</span>
                        </span>
                      </a>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="td_height_120 td_height_lg_80" />
    </section>
  );
};
