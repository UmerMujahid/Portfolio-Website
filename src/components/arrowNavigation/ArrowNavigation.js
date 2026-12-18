import React from "react";
import { Link } from "react-router-dom";
import "./ArrowNavigation.css";

export default function ArrowNavigation({
  prevPage,
  prevText,
  nextPage,
  nextText,
}) {
  return (
    <nav className="arrow-nav-container" aria-label="Section pagination">
      {prevPage ? (
        <Link to={prevPage} className="arrow-nav-link is-prev">
          <span className="arrow-nav-meta">Previous</span>
          <span className="arrow-nav-title">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            <span>{prevText}</span>
          </span>
        </Link>
      ) : (
        <span />
      )}

      {nextPage && (
        <Link to={nextPage} className="arrow-nav-link is-next">
          <span className="arrow-nav-meta">Next section</span>
          <span className="arrow-nav-title">
            <span>{nextText}</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </span>
        </Link>
      )}
    </nav>
  );
}
