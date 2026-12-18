import React from "react";
import "./ProjectLanguages.css";

export default function ProjectLanguages({ logos = [] }) {
  return (
    <div className="project-lang-tags">
      {logos.slice(0, 3).map((logo) => (
        <span key={logo.name} className="project-lang-tag">
          {logo.name}
        </span>
      ))}
    </div>
  );
}
