import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import type { Project } from "../../types/Project";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import LoadingContainer from "../shared/LoadingContainer";
import FeaturedProjectCard from "../shared/FeaturedProjectCard";

interface FeaturedProjectsProps {
  projects: Project[];
  isLoading: boolean;
  error: string | null;
}

export default function FeaturedProjects({
  projects,
  isLoading,
  error,
}: FeaturedProjectsProps) {
  const { t } = useTranslation();
  const headerRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useScrollReveal<HTMLDivElement>({ stagger: true });

  const featuredProjects = [...projects]
    .filter((p) => p.completed || p.featured)
    .slice(0, 4);

  return (
    <section className="py-20 md:py-28 bg-background" id="projects">
      <div className="max-w-7xl mx-auto px-5 md:px-12">
        <div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-16 reveal-ready"
          ref={headerRef}
        >
          <div>
            <span className="section-eyebrow mb-3">
              {t("projects.eyebrow", "Selected Work")}
            </span>
            <h2 className="section-heading">
              {t("projects.headingPrefix", "Featured")}{" "}
              <strong>{t("projects.headingStrong", "Projects")}</strong>
            </h2>
          </div>

          <Link
            to="/projects"
            search={{ q: "", stack: "", category: "", status: "" }}
            className="btn-ghost self-start sm:self-auto"
          >
            <span>{t("projects.goProjects", "View all projects")}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <LoadingContainer
          data={[
            projects.length > 0 ? projects : null,
            error,
            isLoading && projects.length === 0,
          ]}
          size={100}
        >
          {() => (
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 reveal-stagger"
              ref={gridRef}
            >
              {featuredProjects.map((project, idx) => (
                <div key={project.id} className="reveal-ready">
                  <FeaturedProjectCard
                    project={project}
                    staggered={idx % 2 === 1}
                  />
                </div>
              ))}
            </div>
          )}
        </LoadingContainer>
      </div>
    </section>
  );
}
