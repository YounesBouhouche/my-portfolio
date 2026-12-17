import { useState } from "react";
import { useTranslation } from "react-i18next";
import Hero from "./Hero";
import TechStrip from "./TechStrip";
import FeaturedProjects from "./FeaturedProjects";
import WhyPartnerSection from "./WhyPartnerSection";
import GitHubActivitySection from "./GitHubActivitySection";
import MilestonesSection from "./MilestonesSection";
import CtaBand from "./CtaBand";
import SkillGanttChart from "./SkillGanttChart";
import LoadingContainer from "../shared/LoadingContainer";
import ResourceDialog from "../shared/ResourceDialog";
import { usePortfolioData } from "../../hooks/usePortfolioData";
import useQueryFetch from "../../hooks/useFetch";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import type { Skill } from "../../types/Skill";

const groupSkills = (skillsRecord: Record<string, Skill[]> = {}) => {
  const orderedGroups = ["languages", "frameworks", "design", "tools", "other"];
  return orderedGroups
    .map((key) => ({
      category: key,
      skills: skillsRecord[key] || [],
    }))
    .filter((group) => group.skills.length > 0);
};

export default function Home() {
  const { t } = useTranslation();
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const { projects, isLoading: projectsLoading, error: projectsError } = usePortfolioData();
  const skillsData = useQueryFetch<Record<string, Skill[]>>("/db/skills.json", "skills");

  const skillsTitleRef = useScrollReveal<HTMLDivElement>();
  const skillsGridRef = useScrollReveal<HTMLDivElement>({ stagger: true });

  return (
    <>
      <div className="hero-viewport">
        <Hero />
        <TechStrip />
      </div>

      <main>
        <FeaturedProjects
          projects={projects}
          isLoading={projectsLoading}
          error={projectsError}
        />

        <WhyPartnerSection />

        <GitHubActivitySection />

        {/* Skills Matrix */}
        <section className="py-20 md:py-24 bg-background border-t border-border" id="skills">
          <div className="max-w-7xl mx-auto px-5 md:px-12">
            <div className="mb-12 reveal-ready" ref={skillsTitleRef}>
              <span className="section-eyebrow mb-3">
                {t("skills.eyebrow", "Technical Stack")}
              </span>
              <h2 className="section-heading">
                {t("skills.title", "Skills")}
              </h2>
            </div>

            <LoadingContainer data={skillsData} size={100}>
              {(data) => (
                <div
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6 reveal-stagger"
                  ref={skillsGridRef}
                >
                  {groupSkills(data).map((group) => (
                    <div key={group.category} className="reveal-ready">
                      <SkillGanttChart
                        category={group.category}
                        skills={group.skills}
                        onSkillClick={setSelectedSkill}
                      />
                    </div>
                  ))}
                </div>
              )}
            </LoadingContainer>
          </div>
        </section>

        <MilestonesSection />

        <CtaBand />
      </main>

      <ResourceDialog
        isOpen={!!selectedSkill}
        onClose={() => setSelectedSkill(null)}
        skillName={selectedSkill?.name || ""}
        resources={selectedSkill?.resources}
      />
    </>
  );
}
