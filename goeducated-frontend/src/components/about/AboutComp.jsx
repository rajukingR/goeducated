import React from "react";
import { Link } from "react-router-dom";
import aboutImg1 from "../../assets/img/Bg/1.1.png";
import aboutImg2 from "../../assets/img/Bg/1.2.png";
import circleText from "../../assets/img/home_1/about_circle_text3.svg";
import { VideoPlayer } from "../videos/VideoPlayer";

export const AboutComp = () => {
  return (
    <section>
      <div className="td_height_120 td_height_lg_80" />
      <div className="td_about td_style_1">
        <div className="container">
          <div className="row align-items-center td_gap_y_40">
            <div
              className="col-lg-6 wow fadeInLeft"
              data-wow-duration="1s"
              data-wow-delay="0.25s"
            >
              <div className="td_about_thumb_wrap">

                <div className="td_about_year text-uppercase td_fs_64 td_bold">
                  EST 2024
                </div>
                <div className="td_about_thumb_1">
                  <img src={aboutImg1} alt="About" />
                </div>
                <div className="td_about_thumb_2">
                  <img src={aboutImg2} alt="About" />
                </div>

                {/* <VideoPlayer
                  trigger={ */}
                    <a
                      // href="#vid"
                      href="https://www.youtube.com/channel/UCpq7i2GUd65IQuVtyFoFmGA"
                      target="_blank"
                      className="td_circle_text td_center "
                      // className="td_circle_text td_center td_video_open"

                    >
                      <svg
                        width="15"
                        height="19"
                        viewBox="0 0 15 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M14.086 8.63792C14.6603 9.03557 14.6603 9.88459 14.086 10.2822L2.54766 18.2711C1.88444 18.7303 0.978418 18.2557 0.978418 17.449L0.978418 1.47118C0.978418 0.664496 1.88444 0.189811 2.54767 0.649016L14.086 8.63792Z"
                          fill="white"
                        />
                      </svg>
                      <img src={circleText} alt="Circle text" className="" />
                    </a>
                  {/* }
                /> */}

                <div className="td_circle_shape" />
              </div>
            </div>
            <div
              className="col-lg-6 wow fadeInUp"
              data-wow-duration="1s"
              data-wow-delay="0.3s"
            >
              <div className="td_section_heading td_style_1 td_mb_30">
                <p className="td_section_subtitle_up td_fs_18 td_semibold td_spacing_1 td_mb_10 text-uppercase td_accent_color">
                  About us
                </p>
                <h4 className="td_section_subtitle td_fs_18 mb-0">
                  GoEducated is more than just an education platform — it’s a complete learning ecosystem designed to empower students, professionals, and lifelong learners to unlock their full potential.

                </h4>
                <p className="td_section_subtitle td_fs_18 mb-0">
                 Founded with a mission to make quality education accessible and transformative, GoEducated offers a wide spectrum of courses, from foundational school support to globally relevant certifications and career-focused programs. Whether you're a student in class 8 preparing for board exams, a working professional seeking upskilling, or someone exploring international education, we are here to guide your journey — every step of the way.

                </p>
                
              </div>
          
            </div>
          </div>
        </div>
      </div>

      {/* <div className="td_height_120 td_height_lg_80" /> */}
    </section>
  );
};
