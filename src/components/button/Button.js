import React from "react";
import { Link } from "react-router-dom";
import "./Button.css";

export default function Button({
  text,
  className = "",
  href = "#",
  newTab = false,
  variant = "primary",
  icon = null,
}) {
  const isInternal = href && href.startsWith("/") && !href.endsWith(".pdf");
  const btnClass = `ui-btn ui-btn-${variant}`;

  return (
    <div className={className}>
      {isInternal ? (
        <Link className={btnClass} to={href}>
          <span>{text}</span>
          {icon && <span className="ui-btn-icon">{icon}</span>}
        </Link>
      ) : (
        <a
          className={btnClass}
          href={href}
          target={newTab ? "_blank" : undefined}
          rel={newTab ? "noopener noreferrer" : undefined}
        >
          <span>{text}</span>
          {icon && <span className="ui-btn-icon">{icon}</span>}
        </a>
      )}
    </div>
  );
}
