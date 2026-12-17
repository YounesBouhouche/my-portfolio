import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { Project } from "../../types/Project";
import LargeProjectCard from "./LargeProjectCard";
import "./ProjectCarousel.css";

export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const { i18n } = useTranslation();
  const direction = i18n.dir();

  const [emblaRef, embla] = useEmblaCarousel({
    loop: true,
    active: true,
    align: "center",
    skipSnaps: false,
    direction,
  });

  useEffect(() => {
    const autoplay = setInterval(() => embla?.scrollNext(), 5500);
    return () => clearInterval(autoplay);
  }, [embla]);

  return (
    <div ref={emblaRef} className="overflow-hidden w-full relative">
      <div className="flex py-6 touch-pan-y touch-pinch-zoom">
        {projects.map((project, index) => (
          <div
            key={project.id ?? index}
            className="flex-shrink-0 w-full md:w-[90%] lg:w-[82%] select-none px-3"
          >
            <LargeProjectCard
              title={project.name}
              description={project.overrideDescription || project.description}
              imageUrl={project.thumbnail}
              projectUrl={"/projects/" + project.id}
              releaseDate={project.releaseDate}
              technologies={project.technologies}
              index={index + 1}
              category={project.category}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
