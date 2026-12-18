import React from "react";
import "./CertificationCard.css";

export default function CertificationCard({ certificate }) {
  const Wrapper = certificate.certificate_link ? "a" : "div";
  const linkProps = certificate.certificate_link
    ? {
        href: certificate.certificate_link,
        target: "_blank",
        rel: "noopener noreferrer",
      }
    : {};

  return (
    <Wrapper className="cert-card" {...linkProps}>
      <div
        className={`cert-logo-box ${
          certificate.fullBleed ? "is-fullbleed" : ""
        }`}
      >
        <img
          className="cert-logo-img"
          src={require(`../../assets/images/${certificate.logo_path}`)}
          alt={certificate.alt_name}
        />
      </div>
      <div className="cert-body">
        <h3 className="cert-body-title">{certificate.title}</h3>
        <p className="cert-body-subtitle">{certificate.subtitle}</p>
      </div>
      {certificate.certificate_link && (
        <span className="cert-arrow" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </span>
      )}
    </Wrapper>
  );
}
