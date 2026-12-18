import React from "react";
import "./Certifications.css";
import { certifications } from "../../portfolio";
import CertificationCard from "../../components/certificationCard/CertificationCard";

export default function Certifications() {
  return (
    <section className="certs-section" id="certs">
      <div className="certs-section-header">
        <h2 className="certs-section-title">Certifications & honors</h2>
        <span className="certs-section-count tabular">
          {certifications.certifications.length} credentials
        </span>
      </div>
      <div className="certs-grid">
        {certifications.certifications.map((cert, idx) => (
          <CertificationCard key={idx} certificate={cert} />
        ))}
      </div>
    </section>
  );
}
