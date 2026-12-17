import { useTranslation } from "react-i18next";
import useQueryFetch from "../../hooks/useFetch";
import type { Experience } from "../../types/Experience";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import LoadingContainer from "../shared/LoadingContainer";
import "./MilestonesSection.css";

interface TimelineEntry {
  kind: "experience" | "education";
  date: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
}

export default function MilestonesSection() {
  const { t } = useTranslation();
  const [experiences, expError, expLoading] = useQueryFetch<Experience[]>(
    "/db/experience.json",
    "experience"
  );

  const headerRef = useScrollReveal<HTMLDivElement>();

  const entries: TimelineEntry[] = [
    ...(experiences || []).map((exp) => ({
      kind: "experience" as const,
      date: exp.date,
      title: `${exp.role} - ${exp.company}`,
      subtitle: t("milestones.experienceTag", "Experience"),
      description: exp.description,
      items: exp.items,
    })),
  ];

  return (
    <section className="py-12 md:py-16 bg-background" id="milestones">
      <div className="max-w-7xl mx-auto px-5 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-10 reveal-ready" ref={headerRef}>
          <span className="section-eyebrow mb-3">
            {t("milestones.eyebrow", "Experience & Education")}
          </span>
          <h2 className="section-heading">
            {t("milestones.headingPrefix", "Professional")}{" "}
            <strong>{t("milestones.headingStrong", "Milestones & Impact")}</strong>
          </h2>
        </div>

        <div className="milestones-timeline">
          <LoadingContainer
            data={[
              entries.length > 0 ? entries : null,
              expError,
              expLoading && entries.length === 0,
            ]}
            size={80}
          >
            {(items) => (
              <div className="milestones-list">
                {items.map((item, idx) => (
                  <div key={`${item.kind}-${idx}`} className="milestone-item">
                    <div className="milestone-meta">
                      <span className="milestone-date">{item.date}</span>
                    </div>
                    <h3 className="milestone-title">{item.title}</h3>
                    <p className="milestone-desc">{item.description}</p>
                    {item.items.length > 0 && (
                      <ul className="milestone-items">
                        {item.items.map((i, idx) => (
                          <li key={idx}>{i}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </LoadingContainer>
        </div>
      </div>
    </section>
  );
}
