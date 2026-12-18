import React from "react";
import "./CompetitiveSites.css";

export default function CompetitiveSites({ logos }) {
  return (
    <div className="profile-links-row">
      {logos.map((logo) => (
        <a
          key={logo.siteName}
          href={logo.profileLink}
          target="_blank"
          rel="noopener noreferrer"
          className="profile-link-chip"
        >
          <span
            className="iconify profile-link-icon"
            data-icon={logo.iconifyClassname}
            data-inline="false"
          />
          <span>{logo.siteName}</span>
        </a>
      ))}
    </div>
  );
}
