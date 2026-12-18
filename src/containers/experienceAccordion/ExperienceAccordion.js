import React, { useState } from "react";
import ExperienceCard from "../../components/experienceCard/ExperienceCard.js";
import "./ExperienceAccordion.css";

export default function ExperienceAccordion({ sections }) {
  // Show Internships first by default in "All" order, or let user filter by tab
  const ordered = [
    ...sections.filter((s) => s.title === "Internships"),
    ...sections.filter((s) => s.title !== "Internships"),
  ];
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", ...ordered.map((s) => s.title)];
  const visibleSections =
    activeTab === "All"
      ? ordered
      : ordered.filter((s) => s.title === activeTab);

  return (
    <div className="ember-exp-wrap">
      <div
        className="ember-filter-bar"
        role="tablist"
        aria-label="Experience categories"
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            className={`ember-filter-pill ${
              activeTab === tab ? "is-active" : ""
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="ember-exp-sections">
        {visibleSections.map((section) => (
          <section key={section.title} className="ember-exp-group">
            <div className="ember-exp-group-head">
              <h2 className="ember-exp-group-title">
                {section.title}
                <span className="hl">.</span>
              </h2>
              <span className="chip tabular">
                {section.experiences.length}{" "}
                {section.experiences.length === 1 ? "role" : "roles"}
              </span>
            </div>

            <div className="ember-exp-timeline">
              {section.experiences.map((item, idx) => (
                <ExperienceCard
                  key={`${section.title}-${idx}`}
                  experience={item}
                  index={idx}
                  isLast={idx === section.experiences.length - 1}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
