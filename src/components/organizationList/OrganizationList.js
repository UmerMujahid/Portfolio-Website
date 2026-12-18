import React from "react";
import "./OrganizationList.css";

export default function OrganizationList({ logos = [] }) {
  return (
    <ul className="org-chip-grid">
      {logos.map((logo) => (
        <li key={logo.login} className="org-chip">
          <img
            src={logo.avatarUrl}
            alt={logo.login}
            className="org-chip-avatar"
          />
          <span className="org-chip-name">{logo.login}</span>
        </li>
      ))}
    </ul>
  );
}
