import React from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import EmberHero from "../../components/emberHero/EmberHero";
import Organizations from "../../containers/organizations/Organizations";
import PullRequests from "../../containers/pullRequests/PullRequests";
import TopButton from "../../components/topButton/TopButton";
import ArrowNavigation from "../../components/arrowNavigation/ArrowNavigation";
import ContributionHeatmap from "../../components/contributionHeatmap/ContributionHeatmap";
import RepositoryList from "../../components/repositoryList/RepositoryList";
import TopLanguages from "../../components/topLanguages/TopLanguages";
import ContributionsData from "../../shared/opensource/contributions.json";
import RepositoriesData from "../../shared/opensource/repositories.json";
import PullRequestsData from "../../shared/opensource/pull_requests.json";
import "./Opensource.css";

export default function Opensource(props) {
  const totalContribs = ContributionsData.totalContributions || 0;
  const repoCount = RepositoriesData.data ? RepositoriesData.data.length : 0;
  const mergedPrs = PullRequestsData.merged || 0;

  return (
    <div className="page-shell">
      <Header theme={props.theme} />
      <main id="main-content" className="page-main">
        <EmberHero
          word="OPENSOURCE"
          eyebrow="GitHub live activity · @UmerMujahid"
          title="Open"
          highlight="Source"
          description="52-week contribution heatmap, all 26 public repositories, language breakdown, and 21 merged pull requests synced directly from GitHub."
        >
          <div className="os-hero-pills">
            <span className="chip is-orange tabular">
              {totalContribs} contributions
            </span>
            <span className="chip tabular">{repoCount} public repos</span>
            <span className="chip tabular">{mergedPrs} merged PRs</span>
          </div>
        </EmberHero>

        <div className="ember-section wrap">
          {/* Stat Row */}
          <div className="os-stats-row">
            <div className="os-stat-card">
              <span className="os-stat-label">Contributions (12 months)</span>
              <span className="os-stat-value os-stat-accent tabular">
                {totalContribs}
              </span>
            </div>
            <div className="os-stat-card">
              <span className="os-stat-label">Public repositories</span>
              <span className="os-stat-value tabular">{repoCount}</span>
            </div>
            <div className="os-stat-card">
              <span className="os-stat-label">Merged pull requests</span>
              <span className="os-stat-value tabular">{mergedPrs}</span>
            </div>
          </div>

          <ContributionHeatmap />

          <div className="os-metrics-grid">
            <div className="os-metrics-main">
              <RepositoryList />
            </div>
            <div className="os-metrics-side">
              <TopLanguages />
            </div>
          </div>

          <PullRequests />
          <Organizations />
        </div>
      </main>

      <ArrowNavigation
        theme={props.theme}
        prevPage="/projects"
        prevText="Projects"
        nextPage="/contact"
        nextText="Contact"
      />
      <Footer theme={props.theme} />
      <TopButton theme={props.theme} />
    </div>
  );
}
