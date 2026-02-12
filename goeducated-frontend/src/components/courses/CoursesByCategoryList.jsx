import React from "react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategoryFilteredData } from "../../store/app-home/courses/courseCategoryThunks";
import {
  setCurrentPage,
  clearData,
} from "../../store/app-home/courses/courseCategorySlice";
import { useNavigate } from "react-router-dom";

import user from "../../assets/img/icons/user_3.svg";
import book from "../../assets/img/icons/book.svg";
import { getCourseImage } from "../../config/courseImages"; // Updated import

export const CoursesByCategoryList = ({ category, sortBy }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data, currentPage, totalPages, loading, error } = useSelector(
    (state) => state.coursebycategory
  );

  console.log(data);

  const limit = 9; // Items per page

  useEffect(() => {
    // dispatch(clearData);
    dispatch(fetchCategoryFilteredData({ page: currentPage, limit, category, sortBy }));
  }, [dispatch, currentPage, category, sortBy]); // Re-fetch when sortBy changes
  
  useEffect(() => {
    return () => {
      dispatch(setCurrentPage(1)); // Reset page to 1
    };
  }, [dispatch]);

  useEffect(() => {
    const obituarySection = document.getElementById("course-list");
    if (obituarySection) {
      window.scrollTo({
        top: obituarySection.offsetTop - 100,
        behavior: "smooth",
      });
    }
  }, [currentPage]);

  if (loading)
    return (
      <p>
        <span className="loader"></span>
      </p>
    );
  if (error) return <p>{error}</p>;

  return (
    <div className="row td_gap_y_30 td_row_gap_30" id="course-list">
      {Array.isArray(data) && data.length === 0 ? (
        <div className="flex-centre-c">
          <div className="td_fs_16 td_medium td_p td_bg_color td_radius_3 td_heading_color">
            Courses Coming soon
          </div>
        </div>
      ) : (
        data.map((course, index) => (
          <div key={course._id} className="col-xl-6">
            <div className="td_card td_style_5 td_type_3">
              <Link
                to={`/course-details/${course._id}`}
                className="td_card_thumb"
              >
                <span className="td_card_thumb_in td_radius_10">
                  <img 
                    src={getCourseImage(course.courseName, course._id, index)} 
                    alt={course.courseName} 
                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                  />

                  {course.label && (
                    <span className="td_card_label td_accent_bg td_white_color">
                      {course.label}
                    </span>
                  )}
                </span>
              </Link>
              <div className="td_card_content">
                {course.courseCategory === "foundation" ||
                course.courseCategory === "competitive" ||
                course.courseCategory === "certification" ? (
                  <div>
                    <ul className="td_card_meta td_mp_0 td_fs_16 td_medium td_heading_color">
                      <li>
                        <img src={user} alt="User icon" />
                        <span className="td_opacity_7">{100} Seats</span>
                      </li>
                    </ul>
                  </div>
                ) : (
                  <div>
                    <ul className="td_card_meta td_mp_0 td_fs_16 td_medium td_heading_color">
                      <li>
                        <img src={user} alt="User icon" />
                        <span className="td_opacity_7">{100} Seats</span>
                      </li>

                      <li>
                        <img src={book} alt="Book icon" />
                        <span className="td_opacity_7">{8} Semesters</span>
                      </li>
                    </ul>
                  </div>
                )}
                <h2 className="td_card_title td_fs_24 td_semibold td_mb_12">
                  <Link to={`/course-details/${course._id}`}>
                    {course.courseName}
                  </Link>
                </h2>
                <div className="td_card_price_wrap td_mb_12">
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

                  <span className="td_card_price td_accent_color td_fs_18 td_medium">
                    ₹{50}
                  </span>
                </div>
                <div className="td_card_btns_wrap">
                  <Link
                    to={`/course-details/${course._id}`}
                    className="td_btn td_style_1 td_type_3 td_radius_10 td_medium td_fs_14"
                  >
                    <span className="td_btn_in td_accent_color">
                      <span>View Program</span>
                    </span>
                  </Link>
                  <span className="td_fs_14 td_medium td_heading_color">
                    Robert Anderson
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))
      )}

      {Array.isArray(data) && data.length > 0 && totalPages > 1 && (
        <div className="pagination-container">
          <button
            onClick={() => dispatch(setCurrentPage(currentPage - 1))}
            disabled={currentPage === 1}
            className={`pagination-button ${
              currentPage === 1 ? "disabled" : ""
            }`}
          >
            Previous
          </button>
          <span className="pagination-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => dispatch(setCurrentPage(currentPage + 1))}
            disabled={currentPage === totalPages}
            className={`pagination-button ${
              currentPage === totalPages ? "disabled" : ""
            }`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};