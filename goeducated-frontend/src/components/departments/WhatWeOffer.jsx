import React from "react";
import icon1 from "../../assets/img/icons/1.png";
import icon2 from "../../assets/img/icons/2.png";
import icon3 from "../../assets/img/icons/3.png";
import icon4 from "../../assets/img/icons/4.png";
import icon5 from "../../assets/img/icons/5.png";
import icon6 from "../../assets/img/icons/6.png";
import icon7 from "../../assets/img/icons/7.png";
import icon8 from "../../assets/img/icons/8.png";

const offerings = [
  {
    title: "Foundation Coaching (Grades 8, 9, 10)",
    description: "Strengthen academic concepts with real-world application",
    icon: icon1,
    delay: "0.2s",
  },
  {
    title: "Competitive Exam Preparation",
    description: "NEET, JEE, UPSC, SSC, and more — taught by top educators",
    icon: icon2,
    delay: "0.3s",
  },
  {
    title: "Diploma & Degree Programs",
    description: "Practical, industry-oriented learning across fields",
    icon: icon3,
    delay: "0.4s",
  },
  {
    title: "Postgraduate & Certification Courses",
    description:
      "Specializations for personal growth and professional advancement",
    icon: icon4,
    delay: "0.5s",
  },
  {
    title: "AI & Emerging Tech Certifications",
    description:
      "Future-ready skills in Artificial Intelligence, Data Science, and more",
    icon: icon5,
    delay: "0.6s",
  },
  {
    title: "Study Abroad Consulting",
    description:
      "From coaching to visas — end-to-end support for your global education dreams",
    icon: icon6,
    delay: "0.5s",
  },
  {
    title: "Career Guidance & Mentorship",
    description: "Personalized academic planning and counseling",
    icon: icon7,
    delay: "0.6s",
  },
  {
    title: "Online & Offline Learning Modes",
    description: "Flexible access across India, with plans to expand globally",
    icon: icon8,
    delay: "0.6s",
  },
];
const features = [
  "Expert-led, bite-sized video lessons",
  "Downloadable resources and study materials",
  "Live sessions and offline centers across India",
  "Lifetime access and learning at your pace",
  "Affordable options and educational loans",
  "Strong learner support and career mapping tools",
];

const CheckIcon = () => (
  <svg
    className="td_accent_color"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="12" fill="currentColor" />
    <path
      d="M7.5 14.1136C7.5 14.1136 8.52273 14.1136 9.88636 16.5C9.88636 16.5 13.6765 10.25 17.0455 9"
      stroke="white"
      strokeWidth="0.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export const WhatWeOffer = () => {
  return (
    <section>
      <div className="td_height_112 td_height_lg_75" />
      <div className="container">
        <div
          className="td_section_heading td_style_1 text-center wow fadeInUp"
          data-wow-duration="1s"
          data-wow-delay="0.2s"
        >
          <p className="td_section_subtitle_up td_fs_18 td_semibold td_spacing_1 td_mb_10 text-uppercase td_accent_color">
            What We Offer
          </p>
          <h2 className="td_section_title td_fs_48 mb-0">
            Integrated Learning & Career Programs
          </h2>
          <p className="td_section_subtitle td_fs_18 mb-10">
            From school-level coaching to competitive exams, industry-ready
            certifications, and global education <br /> consulting — we offer
            expert-led programs designed to foster academic excellence, career
            growth, and <br /> lifelong learning through flexible online and
            offline modes.
          </p>
        </div>

        <div className="td_height_50 td_height_lg_50" />

        <div className="td_iconbox_1_wrap grid grid-cols-1 md:grid-cols-3 gap-8">
          {offerings.map((item, idx) => (
            <div
              key={idx}
              className="td_iconbox td_style_1 text-center wow fadeInUp"
              data-wow-duration="1s"
              data-wow-delay={item.delay}
            >
              <div className="td_iconbox_icon td_accent_color td_mb_20">
                <img
                  src={item.icon}
                  alt={`${item.title} icon`}
                  width="60"
                  height="60"
                />
              </div>
              <h3 className="td_iconbox_title mb-10 td_medium td_fs_20">
                {item.title}
              </h3>
              <p className="td_icon_description">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="td_card_info">
          <div className="td_card_info_in">
            <h3 className="td_fs_32 td_mb_20 custom_top_p">Why GoEducated?</h3>
            <p className="td_mb_30 td_fs_18">
              We understand that modern learners need flexibility, relevance,
              and results. That’s why our platform offers:
            </p>

            <div className="td_mb_40 custom_bottom_p">
              <ul className="td_list td_style_2 td_type_2 td_fs_18 td_medium td_heading_color td_mp_0">
                {features.map((feature, idx) => (
                  <li key={idx}>
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
