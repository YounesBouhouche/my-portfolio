import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  useGitHubContributions,
  type GitHubContributionDay,
} from "../../hooks/useGitHubContributions";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./GitHubActivitySection.css";

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export default function GitHubActivitySection() {
  const { t } = useTranslation();
  const { data, isLoading, error } = useGitHubContributions("YounesBouhouche");
  const [hovered, setHovered] = useState<GitHubContributionDay | null>(null);
  const revealRef = useScrollReveal<HTMLDivElement>();

  const { weeks, monthMarkers } = useMemo(() => {
    const days = data?.contributions ?? [];
    if (days.length === 0) return { weeks: [], monthMarkers: [] as { col: number; label: string }[] };

    // Group into columns of 7 days starting from Sunday of the first week
    const firstDate = new Date(days[0].date + "T00:00:00");
    const leadingBlanks = firstDate.getDay();
    const padded: (GitHubContributionDay | null)[] = [
      ...Array(leadingBlanks).fill(null),
      ...days,
    ];

    const cols: (GitHubContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      cols.push(slice);
    }

    const markers: { col: number; label: string }[] = [];
    let lastMonth = -1;
    cols.forEach((col, colIdx) => {
      const firstValid = col.find(Boolean);
      if (!firstValid) return;
      const month = new Date(firstValid.date + "T00:00:00").getMonth();
      if (month !== lastMonth) {
        markers.push({ col: colIdx, label: MONTH_NAMES[month] });
        lastMonth = month;
      }
    });

    return { weeks: cols, monthMarkers: markers };
  }, [data]);

  return (
    <section className="py-16 md:py-20 bg-background-alt border-t border-border" id="github-activity">
      <div className="max-w-7xl mx-auto px-5 md:px-12 reveal-ready" ref={revealRef}>
        <div className="gh-card">
          <div className="gh-header">
            <div>
              <span className="section-eyebrow mb-2">
                {t("github.eyebrow", "Open Source Activity")}
              </span>
              <h2 className="gh-title">
                {t("github.headingPrefix", "GitHub")}{" "}
                <strong>{t("github.headingStrong", "Contributions")}</strong>
              </h2>
            </div>

            <div className="gh-meta">
              {data && (
                <div className="gh-total">
                  <span className="gh-total-num">{data.total.toLocaleString()}</span>
                  <span className="gh-total-label">
                    {t("github.lastYear", "contributions in the last year")}
                  </span>
                </div>
              )}
              <a
                href="https://github.com/YounesBouhouche"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost text-xs py-2 px-3"
                dir="ltr"
              >
                @YounesBouhouche ↗
              </a>
            </div>
          </div>

          {isLoading ? (
            <div className="gh-skeleton" aria-label="Loading GitHub contributions" />
          ) : error || weeks.length === 0 ? (
            <div className="gh-fallback">
              <p className="text-sm text-ink-muted font-body">
                {t("github.unavailable", "Live GitHub contribution graph is currently unavailable.")}
              </p>
              <a
                href="https://github.com/YounesBouhouche"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost text-xs py-2 px-4"
              >
                {t("github.visitProfile", "View GitHub Profile")}
              </a>
            </div>
          ) : (
            <div className="gh-graph-scroll" dir="ltr">
              <div className="gh-graph-wrap">
                {/* Month labels */}
                <div
                  className="gh-months"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(10px, 1fr))` }}
                >
                  {weeks.map((_, colIdx) => {
                    const marker = monthMarkers.find((m) => m.col === colIdx);
                    return (
                      <span key={colIdx} className="gh-month-cell">
                        {marker ? marker.label : ""}
                      </span>
                    );
                  })}
                </div>

                {/* 52-week heatmap grid */}
                <div
                  className="gh-grid"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(10px, 1fr))` }}
                >
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="gh-col">
                      {week.map((day, dIdx) =>
                        day ? (
                          <div
                            key={day.date}
                            className={`gh-cell gh-level-${day.level}`}
                            title={`${day.count} contributions on ${day.date}`}
                            onMouseEnter={() => setHovered(day)}
                            onMouseLeave={() => setHovered(null)}
                          />
                        ) : (
                          <div key={`empty-${wIdx}-${dIdx}`} className="gh-cell gh-cell--empty" />
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Footer legend + fixed-height hover readout */}
          <div className="gh-footer">
            <div className="gh-readout" aria-live="polite">
              {hovered
                ? `${hovered.count} ${t("github.contributionsOn", "contributions on")} ${hovered.date}`
                : t("github.hoverHint", "Hover any square to inspect daily activity")}
            </div>
            <div className="gh-legend" aria-label="Contribution intensity legend">
              <span>{t("github.less", "Less")}</span>
              <span className="gh-cell gh-level-0" />
              <span className="gh-cell gh-level-1" />
              <span className="gh-cell gh-level-2" />
              <span className="gh-cell gh-level-3" />
              <span className="gh-cell gh-level-4" />
              <span>{t("github.more", "More")}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
