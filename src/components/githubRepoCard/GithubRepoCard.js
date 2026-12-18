import React from "react";
import ProjectLanguages from "../../components/projectLanguages/ProjectLanguages";
import Reveal from "../reveal/Reveal";
import "./GithubRepoCard.css";

const formatDate = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  });
};

export default function GithubRepoCard({ repo, featured = false, index = 0 }) {
  const name = repo.name || repo.node?.name || "";
  const description = repo.description || repo.node?.description || "";

  return (
    <Reveal
      delay={Math.min(index, 5)}
      className={featured ? "project-card-span" : ""}
    >
      <a
        href={repo.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`ember-project-card ${featured ? "is-featured" : ""}`}
      >
        <div className="ember-project-top">
          <div className="ember-project-badges">
            <span className="ember-project-index tabular">
              {String(index + 1).padStart(2, "0")}
            </span>
            {featured && <span className="chip is-orange">Latest public</span>}
          </div>
          <span className="ember-project-date tabular">
            {formatDate(repo.createdAt)}
          </span>
        </div>

        <h3 className="ember-project-title">{name}</h3>
        <p className="ember-project-desc">{description}</p>

        <div className="ember-project-bottom">
          <ProjectLanguages logos={repo.languages || []} />
          <span className="ember-project-arrow" aria-hidden="true">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </span>
        </div>
      </a>
    </Reveal>
  );
}
