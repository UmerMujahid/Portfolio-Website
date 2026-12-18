import React from "react";
import "./Educations.css";
import DegreeCard from "../../components/degreeCard/DegreeCard.js";
import { degrees } from "../../portfolio";

export default function Educations() {
  return (
    <section className="edu-section" id="educations">
      <div className="edu-section-header">
        <h2 className="edu-section-title">Degrees</h2>
        <span className="edu-section-count tabular">
          {degrees.degrees.length} programs
        </span>
      </div>
      <div className="edu-list">
        {degrees.degrees.map((degree, idx) => (
          <DegreeCard key={degree.title} degree={degree} index={idx} />
        ))}
      </div>
    </section>
  );
}
