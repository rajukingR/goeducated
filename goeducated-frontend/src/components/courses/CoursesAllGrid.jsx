import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchFilteredData } from "../../store/app-home/courses/courseThunks";
import {
  setCurrentPage,
  clearData,
} from "../../store/app-home/courses/courseSlice";

import user from "../../assets/img/icons/user_3.svg";
import book from "../../assets/img/icons/book.svg";
const baseURL = import.meta.env.VITE_B_END;

// Import from central config
import { getCourseImage } from "../../config/courseImages";

export const CoursesAllGrid = ({ sortBy }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data, totalRecords, currentPage, totalPages, loading, error } =
    useSelector((state) => state.allcourses);

  const limit = 9;

  useEffect(() => {
    dispatch(fetchFilteredData({ page: currentPage, limit, sortBy }));
  }, [dispatch, currentPage, sortBy]);

  useEffect(() => {
    return () => {
      dispatch(setCurrentPage(1));
    };
  }, [dispatch]);

  useEffect(() => {
    const courseSection = document.getElementById("course-grid-list");
    if (courseSection) {
      window.scrollTo({
        top: courseSection.offsetTop - 100,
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
    <div className="row td_gap_y_30 td_row_gap_30" id="course-grid-list">
      {data.map((course, index) => (
        <div key={course._id} className="col-lg-4 col-md-6">
          <div className="td_card td_style_3 d-block td_radius_10">
            {course.label && (
              <span className="td_card_label td_accent_bg td_white_color">
                {course.label}
              </span>
            )}
            <Link
              to={`/course-details/${course._id}`}
              className="td_card_thumb"
            >
              <img
                src={`${baseURL}/uploads/images/${course.courseThumbnail}`}
                alt={course.courseName}
                style={{ width: '100%', height: '300px', objectFit: 'cover' }}
              />

            </Link>
            <div className="td_card_info td_white_bg">
              <div className="td_card_info_in">
                {["foundation", "competitive", "certification"].includes(
                  course.courseCategory
                ) ? (
                  <ul className="td_card_meta td_mp_0 td_fs_18 td_medium td_heading_color">
                    <li>
                      <img src={user} alt="User icon" />
                      <span className="td_opacity_7">{100} Seats</span>
                    </li>
                  </ul>
                ) : (
                  <ul className="td_card_meta td_mp_0 td_fs_18 td_medium td_heading_color">
                    <li>
                      <img src={user} alt="User icon" />
                      <span className="td_opacity_7">{course.courseSeats} Seats</span>
                    </li>
                    <li>
                      <img src={book} alt="Book icon" />
                      <span className="td_opacity_7">{course.courseSemesters} Semesters</span>
                    </li>
                  </ul>
                )}

                <Link
                  to={`/courses-by-category-g/${course.courseCategory.toLowerCase()}`}
                  className="td_card_category td_fs_14 td_bold td_heading_color td_mb_14"
                >
                  {course.courseCategory.charAt(0).toUpperCase() +
                    course.courseCategory.slice(1)}
                </Link>

                <h2 className="td_card_title td_fs_24 td_mb_16">
                  <Link to={`/course-details/${course._id}`}>
                    {course.courseName}
                  </Link>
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
                  <Link
                    to={`/course-details/${course._id}`}
                    className="td_btn td_style_1 td_radius_10 td_medium"
                  >
                    <span className="td_btn_in td_white_color td_accent_bg">
                      <span>View Program</span>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {Array.isArray(data) && data.length > 0 && totalPages > 1 && (
        <div className="pagination-container">
          <button
            onClick={() => dispatch(setCurrentPage(currentPage - 1))}
            disabled={currentPage === 1}
            className={`pagination-button ${currentPage === 1 ? "disabled" : ""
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
            className={`pagination-button ${currentPage === totalPages ? "disabled" : ""
              }`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};