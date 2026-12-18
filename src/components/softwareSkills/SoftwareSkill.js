import React from "react";
import "./SoftwareSkill.css";

export default function SoftwareSkill({ logos }) {
  return (
    <ul className="skill-pill-list">
      {logos.map((logo) => (
        <li key={logo.skillName} className="skill-pill-item">
          {logo.fontAwesomeClassname && (
            <span
              className="iconify skill-pill-icon"
              data-icon={logo.fontAwesomeClassname}
              style={logo.style}
              data-inline="false"
            />
          )}
          {!logo.fontAwesomeClassname && logo.imageSrc && (
            <img
              className="skill-pill-img"
              src={`${process.env.PUBLIC_URL}/skills/${logo.imageSrc}`}
              alt=""
            />
          )}
          <span className="skill-pill-label">{logo.skillName}</span>
        </li>
      ))}
    </ul>
  );
}
