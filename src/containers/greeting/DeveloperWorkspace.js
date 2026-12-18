import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./DeveloperWorkspace.css";
import RepositoriesData from "../../shared/opensource/repositories.json";
import PullRequestsData from "../../shared/opensource/pull_requests.json";
import ContributionsData from "../../shared/opensource/contributions.json";

const SPEC_ROWS = [
  {
    key: "Latest internship",
    value: "AI/ML Intern · Logitrix Solutions (Aug–Nov 2026)",
  },
  {
    key: "Summer program",
    value: "GenAI Engineer Intern · FSC, FAST-NUCES (Jul–Aug 2026)",
  },
  {
    key: "Recent public work",
    value: "SemiFedFlood · DefectLoupe · FoodLoop · Navigator AI",
  },
  {
    key: "Academic standing",
    value: "CGPA 3.65 / 4.00 · 5x Dean's List of Honours",
  },
];

export default function DeveloperWorkspace() {
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState([]);

  const repoCount = RepositoriesData.data ? RepositoriesData.data.length : 0;
  const prCount = PullRequestsData.merged || 0;
  const contribCount = ContributionsData.totalContributions || 0;

  const runVerification = () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);

    const lines = [
      `$ portfolio verify --user UmerMujahid`,
      `repos     ${repoCount} public repositories indexed`,
      `prs       ${prCount} merged pull requests verified`,
      `activity  ${contribCount} contributions in past 52 weeks`,
      `status    ready for review`,
    ];

    lines.forEach((line, idx) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, line]);
        if (idx === lines.length - 1) {
          setIsRunning(false);
        }
      }, (idx + 1) * 260);
    });
  };

  return (
    <div className="workbench-card">
      <div className="workbench-header">
        <div className="workbench-title-group">
          <span className="workbench-dot" aria-hidden="true" />
          <span className="workbench-filename">engineering-dossier.json</span>
        </div>
        <span className="workbench-keycap">FAST-NUCES '27</span>
      </div>

      {/* Live GitHub metrics strip */}
      <div className="workbench-metrics">
        <div className="workbench-metric">
          <span className="workbench-metric-value tabular">{repoCount}</span>
          <span className="workbench-metric-label">Public repos</span>
        </div>
        <div className="workbench-metric">
          <span className="workbench-metric-value tabular">{prCount}</span>
          <span className="workbench-metric-label">Merged PRs</span>
        </div>
        <div className="workbench-metric">
          <span className="workbench-metric-value workbench-metric-accent tabular">
            {contribCount}
          </span>
          <span className="workbench-metric-label">Contributions (1y)</span>
        </div>
      </div>

      {/* Key-value spec rows */}
      <dl className="workbench-specs">
        {SPEC_ROWS.map((row) => (
          <div key={row.key} className="workbench-spec-row">
            <dt className="workbench-spec-key">{row.key}</dt>
            <dd className="workbench-spec-val">{row.value}</dd>
          </div>
        ))}
      </dl>

      {/* Optional verification output */}
      {logs.length > 0 && (
        <div className="workbench-log" role="status" aria-live="polite">
          {logs.map((line, idx) => (
            <div
              key={idx}
              className={`workbench-log-line ${
                idx === 0
                  ? "is-cmd"
                  : idx === logs.length - 1 && !isRunning
                  ? "is-done"
                  : ""
              }`}
            >
              {line}
            </div>
          ))}
        </div>
      )}

      {/* Footer actions */}
      <div className="workbench-footer">
        <button
          type="button"
          onClick={runVerification}
          disabled={isRunning}
          className="workbench-action-btn"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="6 4 20 12 6 20 6 4" />
          </svg>
          <span>{isRunning ? "Running check" : "Run profile check"}</span>
        </button>

        <Link to="/opensource" className="workbench-link">
          <span>Inspect GitHub metrics</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
