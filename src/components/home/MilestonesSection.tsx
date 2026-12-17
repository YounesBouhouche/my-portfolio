import { useRef } from "react";
import { useTranslation } from "react-i18next";
import useQueryFetch from "../../hooks/useFetch";
import type { Experience } from "../../types/Experience";
import type { Education } from "../../types/Education";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { useElementParallax } from "../../hooks/useParallax";
import LoadingContainer from "../shared/LoadingContainer";
import TextureHook from "../shared/TextureHook";
import "./MilestonesSection.css";

interface TimelineEntry {
  kind: "experience" | "education";
  date: string;
  title: string;
  subtitle: string;
  description: string;
}

export default function MilestonesSection() {
  const { t } = useTranslation();
  const [experiences, expError, expLoading] = useQueryFetch<Experience[]>(
    "/db/experience.json",
    "experience"
  );
  const [education, eduError, eduLoading] = useQueryFetch<Education[]>(
    "/db/education.json",
    "education"
  );

  const headerRef = useScrollReveal<HTMLDivElement>();
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitOffset = useElementParallax(portraitWrapRef, 18);

  const entries: TimelineEntry[] = [
    ...(experiences || []).map((exp) => ({
      kind: "experience" as const,
      date: exp.date,
      title: `${exp.company} — ${exp.role}`,
      subtitle: t("milestones.experienceTag", "Experience"),
      description: exp.description,
    })),
    ...(education || []).map((edu) => ({
      kind: "education" as const,
      date: edu.date,
      title: edu.school,
      subtitle: edu.degree,
      description: edu.details,
    })),
  ];

  const isLoading = expLoading || eduLoading;
  const error = expError || eduError;

  return (
    <section
      className="py-20 md:py-28 bg-background border-t border-border"
      id="milestones"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal-ready" ref={headerRef}>
          <span className="section-eyebrow mb-3">
            {t("milestones.eyebrow", "Experience & Education")}
          </span>
          <h2 className="section-heading">
            {t("milestones.headingPrefix", "Professional")}{" "}
            <strong>{t("milestones.headingStrong", "Milestones & Impact")}</strong>
          </h2>
        </div>

        <div className="milestones-grid">
          {/* Portrait column matching reference */}
          <div className="milestones-portrait-frame" ref={portraitWrapRef}>
            <TextureHook slot="milestones-portrait" />
            <div className="milestones-portrait-glow" aria-hidden="true" />
            <img
              src="/assets/png/me.webp"
              alt={t("footer.name", "Younes Bouhouche")}
              className="milestones-portrait-img"
              loading="lazy"
              decoding="async"
              style={{ transform: `translate3d(0, ${portraitOffset * 0.45}px, 0)` }}
            />
          </div>

          {/* Hairline-divided timeline column */}
          <div className="milestones-timeline">
            <LoadingContainer
              data={[entries.length > 0 ? entries : null, error, isLoading && entries.length === 0]}
              size={80}
            >
              {(items) => (
                <div className="milestones-list">
                  {items.map((item, idx) => (
                    <div key={`${item.kind}-${idx}`} className="milestone-item">
                      <div className="milestone-meta">
                        <span className="milestone-date">{item.date}</span>
                        <span className="tech-chip tech-chip--accent">{item.subtitle}</span>
                      </div>
                      <h3 className="milestone-title">{item.title}</h3>
                      <p className="milestone-desc">{item.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </LoadingContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
