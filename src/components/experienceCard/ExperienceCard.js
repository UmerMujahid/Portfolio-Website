import React from "react";
import Reveal from "../reveal/Reveal";
import "./ExperienceCard.css";

export default function ExperienceCard({
  experience,
  index = 0,
  isLast = false,
}) {
  const isDarkLogo = experience.logo_path === "logitrix.png";
  const isOrange = index % 2 === 0;

  return (
    <Reveal delay={Math.min(index, 5)} className="ember-tl-row">
      {/* Left timeline track */}
      <div className="ember-tl-track" aria-hidden="true">
        <span
          className={`ember-tl-node ${isOrange ? "is-orange" : "is-muted"}`}
        />
        {!isLast && <span className="ember-tl-line" />}
      </div>

      {/* Right Ember card */}
      <article className="ember-exp-card">
        <div className={`ember-exp-logo ${isDarkLogo ? "is-dark" : ""}`}>
          <img
            src={require(`../../assets/images/${experience.logo_path}`)}
            alt={experience.company}
          />
        </div>

        <div className="ember-exp-body">
          <div className="ember-exp-top">
            <div>
              <h3 className="ember-exp-title">{experience.title}</h3>
              <p className="ember-exp-company">
                {experience.company_url ? (
                  <a
                    href={experience.company_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {experience.company} ↗
                  </a>
                ) : (
                  <span>{experience.company}</span>
                )}
              </p>
            </div>
            <div className="ember-exp-meta">
              <span className="chip is-orange tabular">
                {experience.duration}
              </span>
              <span className="ember-exp-loc">{experience.location}</span>
            </div>
          </div>

          <p className="ember-exp-desc">{experience.description}</p>
        </div>
      </article>
    </Reveal>
  );
}
