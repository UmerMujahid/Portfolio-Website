import React from "react";
import "./PullRequestCard.css";

const formatDate = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export default function PullRequestCard({ pullRequest }) {
  const state = (pullRequest.state || "MERGED").toLowerCase();
  const repoFull = `${pullRequest.baseRepository.owner.login}/${pullRequest.baseRepository.name}`;

  return (
    <article className="pr-item">
      <div className="pr-item-main">
        <span
          className={`pr-state-icon is-${state}`}
          title={pullRequest.state}
          aria-label={pullRequest.state}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="18" cy="18" r="3" />
            <circle cx="6" cy="6" r="3" />
            <path d="M6 21V9a9 9 0 0 0 9 9" />
          </svg>
        </span>

        <div className="pr-item-content">
          <h3 className="pr-item-title">
            <a href={pullRequest.url} target="_blank" rel="noopener noreferrer">
              {pullRequest.title}
            </a>
          </h3>
          <div className="pr-item-meta">
            <a
              href={pullRequest.baseRepository.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pr-item-repo"
            >
              {repoFull}
            </a>
            <span className="pr-meta-sep" aria-hidden="true">
              ·
            </span>
            <span className="tabular">#{pullRequest.number}</span>
            <span className="pr-meta-sep" aria-hidden="true">
              ·
            </span>
            <span className="tabular">{formatDate(pullRequest.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="pr-item-stats">
        <span className="pr-stat-files tabular">
          {pullRequest.changedFiles}{" "}
          {pullRequest.changedFiles === 1 ? "file" : "files"}
        </span>
        <span className="pr-stat-diff tabular">
          <span className="pr-diff-add">+{pullRequest.additions}</span>
          <span className="pr-diff-del">-{pullRequest.deletions}</span>
        </span>
        {pullRequest.mergedBy && (
          <a
            href={pullRequest.mergedBy.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`Merged by ${pullRequest.mergedBy.login}`}
            className="pr-avatar-link"
          >
            <img
              src={pullRequest.mergedBy.avatarUrl}
              alt={pullRequest.mergedBy.login}
              className="pr-avatar"
            />
          </a>
        )}
      </div>
    </article>
  );
}
