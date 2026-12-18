import React from "react";
import "./DegreeCard.css";

export default function DegreeCard({ degree, index = 0 }) {
  return (
    <article
      className="degree-card stagger-item"
      style={{ "--stagger-i": Math.min(index, 6) }}
    >
      {degree.logo_path && (
        <div className="degree-logo-box">
          <img
            src={require(`../../assets/images/${degree.logo_path}`)}
            alt={degree.alt_name}
            className="degree-logo-img"
          />
        </div>
      )}

      <div className="degree-content">
        <div className="degree-top">
          <div>
            <h3 className="degree-title">{degree.title}</h3>
            <p className="degree-subtitle">{degree.subtitle}</p>
          </div>
          <span className="degree-duration tabular">{degree.duration}</span>
        </div>

        <ul className="degree-bullets">
          {degree.descriptions.map((sentence, idx) => (
            <li key={idx} className="degree-bullet">
              {sentence}
            </li>
          ))}
        </ul>

        {degree.website_link && (
          <div className="degree-actions">
            <a
              href={degree.website_link}
              target="_blank"
              rel="noopener noreferrer"
              className="degree-link"
            >
              <span>Institution website</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
