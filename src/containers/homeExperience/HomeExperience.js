import React from "react";
import { Link } from "react-router-dom";
import { experience } from "../../portfolio";
import Reveal from "../../components/reveal/Reveal";
import "./HomeExperience.css";

export default function HomeExperience() {
  const internshipSection = experience.sections.find(
    (s) => s.title === "Internships"
  );
  const roles = internshipSection ? internshipSection.experiences : [];

  return (
    <section className="home-exp-section">
      <div className="wrap">
        <div className="home-exp-head">
          <h2 className="home-exp-title">
            My <span className="hl">Work Experience</span>
          </h2>
          <p className="home-exp-sub">
            Hands-on AI/ML, Generative AI, and web engineering internships
          </p>
        </div>

        <div className="home-exp-timeline">
          {roles.map((role, idx) => (
            <Reveal
              key={`${role.company}-${idx}`}
              delay={idx}
              className="home-exp-row"
            >
              <div className="home-exp-left">
                <h3 className="home-exp-company">{role.company}</h3>
                <p className="home-exp-duration tabular">{role.duration}</p>
              </div>

              <div className="home-exp-center" aria-hidden="true">
                <span className="home-exp-node" />
                {idx !== roles.length - 1 && <span className="home-exp-line" />}
              </div>

              <div className="home-exp-right">
                <h3 className="home-exp-role">{role.title}</h3>
                <p className="home-exp-desc">{role.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="home-exp-cta">
          <Link to="/experience" className="home-exp-more-btn">
            <span>View full experience &amp; research</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
