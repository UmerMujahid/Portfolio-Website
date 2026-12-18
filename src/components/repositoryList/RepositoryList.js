import React from "react";
import "./RepositoryList.css";
import RepositoriesData from "../../shared/opensource/repositories.json";

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export default function RepositoryList() {
  const repos = RepositoriesData.data || [];

  return (
    <div className="repo-panel">
      <div className="repo-panel-header">
        <h2 className="repo-panel-title">Public repositories</h2>
        <span className="repo-panel-count tabular">{repos.length} total</span>
      </div>

      <div className="repo-panel-scroll">
        {repos.length > 0 ? (
          repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-row"
            >
              <div className="repo-row-top">
                <div className="repo-row-name-wrap">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="repo-row-icon"
                    aria-hidden="true"
                  >
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                  <h3 className="repo-row-name">{repo.name}</h3>
                </div>
                <span className="repo-row-date tabular">
                  {formatDate(repo.createdAt)}
                </span>
              </div>

              {repo.description && (
                <p className="repo-row-desc">{repo.description}</p>
              )}

              {repo.languages &&
                repo.languages.nodes &&
                repo.languages.nodes.length > 0 && (
                  <div className="repo-row-langs">
                    {repo.languages.nodes.slice(0, 4).map((lang) => (
                      <span key={lang.name} className="repo-row-lang">
                        {lang.name}
                      </span>
                    ))}
                  </div>
                )}
            </a>
          ))
        ) : (
          <div className="empty-state">
            <p className="empty-state-title">No repositories synced</p>
            <p className="empty-state-desc">
              Public GitHub repositories will be listed here once fetched.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
