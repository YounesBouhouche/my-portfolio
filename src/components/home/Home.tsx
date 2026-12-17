import { useState } from "react";
import Hero from "./Hero";
import TechStrip from "./TechStrip";
import FeaturedProjects from "./FeaturedProjects";
import WhyPartnerSection from "./WhyPartnerSection";
import GitHubActivitySection from "./GitHubActivitySection";
import MilestonesSection from "./MilestonesSection";
import CtaBand from "./CtaBand";
import ResourceDialog from "../shared/ResourceDialog";
import { usePortfolioData } from "../../hooks/usePortfolioData";
import type { Skill } from "../../types/Skill";

export default function Home() {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const { projects, isLoading: projectsLoading, error: projectsError } = usePortfolioData();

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
