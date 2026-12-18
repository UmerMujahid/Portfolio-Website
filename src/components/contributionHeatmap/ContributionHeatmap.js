import React, { useState } from "react";
import "./ContributionHeatmap.css";
import ContributionsData from "../../shared/opensource/contributions.json";

const LEVEL_CLASS = {
  NONE: "lvl-0",
  FIRST_QUARTILE: "lvl-1",
  SECOND_QUARTILE: "lvl-2",
  THIRD_QUARTILE: "lvl-3",
  FOURTH_QUARTILE: "lvl-4",
};

const formatDate = (dateStr) => {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function ContributionHeatmap() {
  const [hoveredDay, setHoveredDay] = useState(null);
  const weeks = ContributionsData.weeks || [];
  const total = ContributionsData.totalContributions || 0;

  let activeDays = 0;
  weeks.forEach((w) => {
    (w.contributionDays || []).forEach((d) => {
      if (d.contributionCount > 0) activeDays++;
    });
  });

  // Derive month markers from first week each month appears
  const monthLabels = [];
  let lastMonth = -1;
  weeks.forEach((week, idx) => {
    const first = week.contributionDays && week.contributionDays[0];
    if (!first) return;
    const m = new Date(`${first.date}T00:00:00`).getMonth();
    if (m !== lastMonth) {
      lastMonth = m;
      monthLabels.push({
        idx,
        label: new Date(`${first.date}T00:00:00`).toLocaleDateString("en-US", {
          month: "short",
        }),
      });
    }
  });

  return (
    <section className="heatmap-card" aria-label="GitHub contribution activity">
      <div className="heatmap-header">
        <div>
          <h2 className="heatmap-title">Contribution activity</h2>
          <p className="heatmap-subtitle tabular">
            {total} contributions across {activeDays} active days in the past 52
            weeks
          </p>
        </div>
        <div className="heatmap-readout tabular">
          {hoveredDay
            ? `${hoveredDay.contributionCount} ${
                hoveredDay.contributionCount === 1
                  ? "contribution"
                  : "contributions"
              } on ${formatDate(hoveredDay.date)}`
            : "Hover a day to inspect"}
        </div>
      </div>

      <div className="heatmap-scroll">
        <div className="heatmap-inner">
          <div className="heatmap-months" aria-hidden="true">
            {monthLabels.map((m) => (
              <span
                key={`${m.label}-${m.idx}`}
                className="heatmap-month"
                style={{ gridColumnStart: m.idx + 1 }}
              >
                {m.label}
              </span>
            ))}
          </div>

          <div
            className="heatmap-grid"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, 14px)` }}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="heatmap-week">
                {(week.contributionDays || []).map((day) => (
                  <button
                    key={day.date}
                    type="button"
                    className={`heatmap-cell ${
                      LEVEL_CLASS[day.contributionLevel] || "lvl-0"
                    }`}
                    aria-label={`${day.contributionCount} contributions on ${day.date}`}
                    onMouseEnter={() => setHoveredDay(day)}
                    onFocus={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    onBlur={() => setHoveredDay(null)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="heatmap-footer">
        <span className="heatmap-source">
          Source: GitHub GraphQL · @UmerMujahid
        </span>
        <div className="heatmap-legend" aria-hidden="true">
          <span>Less</span>
          <span className="heatmap-cell lvl-0" />
          <span className="heatmap-cell lvl-1" />
          <span className="heatmap-cell lvl-2" />
          <span className="heatmap-cell lvl-3" />
          <span className="heatmap-cell lvl-4" />
          <span>More</span>
        </div>
      </div>
    </section>
  );
}
