import React from "react";
import { Link } from "react-router-dom";
import "./Skills.css";
import { skills } from "../../portfolio";
import Reveal from "../../components/reveal/Reveal";

export default function SkillSection() {
  return (
    <div className="services-grid">
      {skills.data.map((skill, idx) => (
        <Reveal
          key={skill.title}
          delay={idx}
          as="article"
          className="service-glass-card"
        >
          <div className="service-card-head">
            <h3 className="service-card-title">{skill.title}</h3>
          </div>

          <div className="service-card-body">
            <ul className="service-points">
              {skill.skills.map((line, j) => (
                <li key={j}>{line}</li>
              ))}
            </ul>

            <div className="service-tools-strip">
              {skill.softwareSkills.map((tool) => (
                <span key={tool.skillName} className="service-tool-pill">
                  {tool.fontAwesomeClassname && (
                    <span
                      className="iconify service-tool-icon"
                      data-icon={tool.fontAwesomeClassname}
                      style={tool.style}
                      aria-hidden="true"
                    />
                  )}
                  <span>{tool.skillName}</span>
                </span>
              ))}
            </div>
          </div>

          <Link
            to="/projects"
            className="service-corner-btn"
            aria-label={`Explore ${skill.title} projects`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
