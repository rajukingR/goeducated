import React, { useState, useEffect, useRef } from "react";
import WorldIcon from "../../assets/img/icons/world.svg";

export const HeaderLanguage = () => {
  const [showLang, setShowLang] = useState(false);
  const langRef = useRef(null);

  // Detect click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setShowLang(false);
      }
    };

    if (showLang) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showLang]);

  return (
    <div ref={langRef} className="td_header_language_container">
      <button
        onClick={() => setShowLang((v) => !v)}
        className={`td_header_dropdown_btn td_medium td_heading_color ${
          showLang ? "active" : ""
        }`}
      >
        <span>English</span>
        <img src={WorldIcon} alt="" className="td_header_dropdown_btn_icon" />
      </button>

      {showLang && (
        <ul className="td_header_dropdown_list td_mp_0">
          <li>
            <a href="#">English</a>
          </li>
          <li>
            <a href="#">Spanish</a>
          </li>
          <li>
            <a href="#">Russian</a>
          </li>
        </ul>
      )}
    </div>
  );
};
