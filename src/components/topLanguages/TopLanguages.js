import React from "react";
import "./TopLanguages.css";
import RepositoriesData from "../../shared/opensource/repositories.json";

export default function TopLanguages() {
  const languageCounts = {};
  let totalCount = 0;

  (RepositoriesData.data || []).forEach((repo) => {
    const nodes = (repo.languages && repo.languages.nodes) || [];
    nodes.forEach((lang) => {
      languageCounts[lang.name] = (languageCounts[lang.name] || 0) + 1;
      totalCount++;
    });
  });

  const languageList = Object.keys(languageCounts)
    .map((name) => {
      const count = languageCounts[name];
      const percentage = totalCount
        ? Math.round((count / totalCount) * 100)
        : 0;
      return { name, count, percentage };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const maxCount = languageList.length ? languageList[0].count : 1;

  return (
    <div className="lang-panel">
      <div className="lang-panel-header">
        <h2 className="lang-panel-title">Languages by repo</h2>
        <span className="lang-panel-meta tabular">
          Top {languageList.length}
        </span>
      </div>

      {languageList.length > 0 ? (
        <div className="lang-rows">
          {languageList.map((lang, idx) => {
            const widthPct = Math.max(
              8,
              Math.round((lang.count / maxCount) * 100)
            );
            return (
              <div key={lang.name} className="lang-row">
                <div className="lang-row-top">
                  <span className="lang-row-name">{lang.name}</span>
                  <span className="lang-row-stats tabular">
                    {lang.count} repos · {lang.percentage}%
                  </span>
                </div>
                <div className="lang-bar-track">
                  <div
                    className={`lang-bar-fill ${idx === 0 ? "is-primary" : ""}`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <p className="empty-state-title">No language data yet</p>
          <p className="empty-state-desc">
            Language distribution updates automatically with repository sync.
          </p>
        </div>
      )}
    </div>
  );
}
