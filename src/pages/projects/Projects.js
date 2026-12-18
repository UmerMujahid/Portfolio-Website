import React, { useState } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import EmberHero from "../../components/emberHero/EmberHero";
import GithubRepoCard from "../../components/githubRepoCard/GithubRepoCard";
import Button from "../../components/button/Button";
import TopButton from "../../components/topButton/TopButton";
import ArrowNavigation from "../../components/arrowNavigation/ArrowNavigation";
import { greeting, projectsHeader } from "../../portfolio.js";
import ProjectsData from "../../shared/opensource/projects.json";
import "./Projects.css";

export default function Projects(props) {
  const projects = ProjectsData.data || [];
  const [filter, setFilter] = useState("All");

  const langs = [
    "All",
    "Python",
    "TypeScript",
    "JavaScript",
    "Jupyter Notebook",
  ];
  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) =>
          (p.languages || []).some((l) => l.name === filter)
        );

  return (
    <div className="page-shell">
      <Header theme={props.theme} />
      <main id="main-content" className="page-main">
        <EmberHero
          word="PROJECTS"
          eyebrow={`${projects.length} public GitHub repositories`}
          title="Selected"
          highlight="Projects"
          description={projectsHeader.description}
        >
          <Button
            text="GitHub Profile"
            href={greeting.githubProfile}
            newTab={true}
            variant="primary"
            icon={<span aria-hidden="true">↗</span>}
          />
        </EmberHero>

        <section className="ember-section wrap">
          {/* Filter pills */}
          <div
            className="ember-filter-bar"
            role="tablist"
            aria-label="Filter projects by language"
          >
            {langs.map((lang) => (
              <button
                key={lang}
                type="button"
                role="tab"
                aria-selected={filter === lang}
                className={`ember-filter-pill ${
                  filter === lang ? "is-active" : ""
                }`}
                onClick={() => setFilter(lang)}
              >
                {lang}
              </button>
            ))}
          </div>

          {visible.length > 0 ? (
            <div className="projects-grid">
              {visible.map((repo, idx) => (
                <GithubRepoCard
                  key={repo.id}
                  repo={repo}
                  featured={idx === 0 && filter === "All"}
                  index={idx}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="empty-state-title">No matching public projects</p>
              <p className="empty-state-desc">
                Try another language filter to view all public repositories.
              </p>
            </div>
          )}

          <div className="projects-footer-cta">
            <Button
              text="Browse all 26 public repositories on GitHub"
              href={greeting.githubProfile}
              newTab={true}
              variant="tertiary"
            />
          </div>
        </section>
      </main>

      <ArrowNavigation
        theme={props.theme}
        prevPage="/experience"
        prevText="Experience"
        nextPage="/opensource"
        nextText="Open Source"
      />
      <Footer theme={props.theme} />
      <TopButton theme={props.theme} />
    </div>
  );
}
