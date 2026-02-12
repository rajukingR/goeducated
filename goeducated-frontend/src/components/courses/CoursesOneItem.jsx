import React from "react";
import { Link } from "react-router-dom";

import userIcon from "../../assets/img/icons/user_3.svg";
import bookIcon from "../../assets/img/icons/book.svg";
import courseThumb1 from "../../assets/img/Bg/course/1.png";
const baseURL = import.meta.env.VITE_B_END;

export const CoursesOneItem = ({
  src,
  seats,
  semesters,
  courseCategory,
  popular,
  courseSeats,
  courseSemesters,
  courseThumbnail,
  courseName,
  courseShortDescription,
  totalRatings,
  subCategories,
  _id,
}) => {
  return (
    <div className="td_card td_style_3 d-block td_radius_10">
      <Link to={`/course-details/${_id}`} className="td_card_thumb">
        <img
          src={`${baseURL}/uploads/images/${courseThumbnail}`}
          alt="Course thumbnail"
        />
      </Link>
      <div className="td_card_info td_white_bg">
        <div className="td_card_info_in">
          {courseCategory == "foundation" ||
          courseCategory == "competitive" ||
          courseCategory == "certification" ? (
            <div>
              <ul className="td_card_meta td_mp_0 td_fs_18 td_medium td_heading_color">
                <li>
                  <img src={userIcon} alt="User icon" />
                  <span className="td_opacity_7">{courseSeats} Seats</span>
                </li>
              </ul>
            </div>
          ) : (
            <div>
              <ul className="td_card_meta td_mp_0 td_fs_18 td_medium td_heading_color">
                <li>
                  <img src={userIcon} alt="User icon" />
                  <span className="td_opacity_7">{courseSeats} Seats</span>
                </li>
                <li>
                  <img src={bookIcon} alt="Book icon" />
                  <span className="td_opacity_7">
                    {courseSemesters} Semesters
                  </span>
                </li>
              </ul>
            </div>
          )}
          <Link
            to={`/courses-by-category-g/${courseCategory.toLowerCase()}`}
            className="td_card_category td_fs_14 td_bold td_heading_color td_mb_14"
          >
            <span>
              {courseCategory.charAt(0).toUpperCase() + courseCategory.slice(1)}
            </span>
          </Link>

          <h2 className="td_card_title td_fs_24 td_mb_16">
            <Link to={`/course-details/${_id}`}>{courseName}</Link>
          </h2>

          <p className="td_card_subtitle td_heading_color td_opacity_7 td_mb_20">
            {subCategories}
          </p>

          <p className="td_card_subtitle td_heading_color td_opacity_7 td_mb_20">
            {courseShortDescription}
          </p>

          <div className="td_card_review">
            <div className="td_rating">
              {[1, 2, 3, 4, 5].map((star) => {
                const rating = parseFloat(popular) || 0;
                if (rating >= star) {
                  // full star
                  return (
                    <i
                      key={star}
                      className="fa-solid fa-star td_star_filled"
                    ></i>
                  );
                } else if (rating >= star - 0.5) {
                  // half star
                  return (
                    <i
                      key={star}
                      className="fa-solid fa-star-half-stroke td_star_half"
                    ></i>
                  );
                } else {
                  // empty star
                  return (
                    <i
                      key={star}
                      className="fa-regular fa-star td_star_empty"
                    ></i>
                  );
                }
              })}
            </div>

            <span className="td_heading_color td_opacity_5 td_medium">
              ({popular || 0}/5 Ratings)
            </span>
          </div>

          <div className="td_card_btn">
            <Link
              to={`/course-details/${_id}`}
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
  );
};
