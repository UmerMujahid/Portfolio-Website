import React from "react";
import { Link } from "react-router-dom";
import ProjectsData from "../../shared/opensource/projects.json";
import GithubRepoCard from "../../components/githubRepoCard/GithubRepoCard";
import "./HomeProjects.css";

export default function HomeProjects() {
  const latest = (ProjectsData.data || []).slice(0, 3);

  return (
    <section className="home-proj-band">
      <div className="home-proj-matrix" aria-hidden="true" />

      <div className="wrap home-proj-inner">
        <div className="home-proj-head">
          <div>
            <span className="eyebrow">Selected public repositories</span>
            <h2 className="sec-title">
              Latest <span className="hl">Projects</span>
            </h2>
          </div>
          <Link to="/projects" className="ui-btn ui-btn-primary">
            <span>All {ProjectsData.data.length} public projects</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="home-proj-grid">
          {latest.map((repo, idx) => (
            <GithubRepoCard
              key={repo.id}
              repo={repo}
              featured={idx === 0}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
