import React from "react";
import "./PullRequests.css";
import PullRequestCard from "../../components/pullRequestCard/PullRequestCard";
import pullRequestsData from "../../shared/opensource/pull_requests.json";

export default function PullRequests() {
  const prs = pullRequestsData.data || [];

  return (
    <section className="pr-section" id="pull-requests">
      <div className="pr-section-header">
        <h2 className="pr-section-title">Pull requests</h2>
        <span className="pr-section-meta tabular">
          {pullRequestsData.merged} merged · {pullRequestsData.open} open
        </span>
      </div>
      {prs.length > 0 ? (
        <div className="pr-list">
          {prs.map((pullRequest) => (
            <PullRequestCard key={pullRequest.id} pullRequest={pullRequest} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p className="empty-state-title">No pull requests found</p>
          <p className="empty-state-desc">
            Public pull requests will appear here once synced from GitHub.
          </p>
        </div>
      )}
    </section>
  );
}
