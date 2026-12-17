import type { Project } from "../../types/Project";
import FeaturedProjectCard from "./FeaturedProjectCard";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return <FeaturedProjectCard project={project} />;
}
