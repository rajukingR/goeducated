import React from "react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSubCategoryFilteredData } from "../../store/app-home/courses/courseSubCategoryThunks";
import {
  setCurrentPage,
  clearData,
} from "../../store/app-home/courses/courseSubCategorySlice";
import { useNavigate } from "react-router-dom";
const baseURL = import.meta.env.VITE_B_END;

import user from "../../assets/img/icons/user_3.svg";
import book from "../../assets/img/icons/book.svg";
import courseThumb1 from "../../assets/img/Bg/course/1.png";

export const CoursesBySubCategoryList = ({ subcategory, sortBy }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { data, currentPage, totalPages, loading, error } = useSelector(
    (state) => state.coursebysubcategory
  );

  console.log(data);

  const limit = 9; // Items per page

  useEffect(() => {
    dispatch(
      fetchSubCategoryFilteredData({
        page: currentPage,
        limit,
        subcategory,
        sortBy,
      })
    );
  }, [dispatch, currentPage, subcategory, sortBy]); // Re-fetch when sortBy changes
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
        <span class="loader"></span>
      </p>
    );
  if (error) return <p>{error}</p>;
  return (
    <div className="row td_gap_y_30 td_row_gap_30" id="course-list">
      {Array.isArray(data) && data.length === 0 ? (
        <div className="flex-centre-c">
          <div className=" td_fs_16 td_medium td_p  td_bg_color td_radius_3 td_heading_color ">
 Courses Coming soon          </div>
        </div>
      ) : (
        data.map((course) => (
          <div key={course.id} className="col-xl-6">
            <div className="td_card td_style_5 td_type_3">
              <Link
                to={`/course-details/${course._id}`}
                className="td_card_thumb"
              >
                <span className="td_card_thumb_in td_radius_10">
                  <img src={courseThumb1} alt={course.courseName} />

                  {course.label && (
                    <span className="td_card_label td_accent_bg td_white_color">
                      {course.label}
                    </span>
                  )}
                </span>
              </Link>
              <div className="td_card_content">
                {course.courseCategory == "foundation" ||
                course.courseCategory == "competitive" ||
                course.courseCategory == "certification" ? (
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
                {/* <ul className="td_card_meta td_mp_0 td_fs_16 td_heading_color">
                <li>
                  <img src={user} alt="User icon" />
                  <span className="td_opacity_7">{course.seats} Seats</span>
                  <span className="td_opacity_7">{100} Seats</span>
                </li>
                <li>
                  <img src={book} alt="Book icon" />
                  <span className="td_opacity_7">
                      {course.semesters} Semesters
                    </span>
                  <span className="td_opacity_7">{8} Semesters</span>
                </li>
              </ul> */}
                <h2 className="td_card_title td_fs_24 td_semibold td_mb_12">
                  <Link to={`/course-details/${course._id}`}>
                    {" "}
                    {course.courseName}
                  </Link>
                </h2>
                <div className="td_card_price_wrap td_mb_12">
                  <div className="td_card_review">
                    <div className="td_rating" data-rating={course.rating}>
                      <i className="fa-regular fa-star"></i>
                      <i className="fa-regular fa-star"></i>
                      <i className="fa-regular fa-star"></i>
                      <i className="fa-regular fa-star"></i>
                      <i className="fa-regular fa-star"></i>
                      <div className="td_rating_percentage">
                        <i className="fa-solid fa-star fa-fw"></i>
                        <i className="fa-solid fa-star fa-fw"></i>
                        <i className="fa-solid fa-star fa-fw"></i>
                        <i className="fa-solid fa-star fa-fw"></i>
                        <i className="fa-solid fa-star fa-fw"></i>
                      </div>
                    </div>
                    <span className="td_heading_color td_opacity_5 td_fs_14">
                      (5.0/{course.totalRatings} Ratings)
                    </span>
                  </div>
                  <span className="td_card_price td_accent_color td_fs_18 td_medium">
                    {/* ₹{course.price} */}₹{50}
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
                    {/* {course.instructor} */}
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
