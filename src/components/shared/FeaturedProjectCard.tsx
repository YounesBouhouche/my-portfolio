import { useRef } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import type { Project } from "../../types/Project";
import { useAppContext } from "../../context/AppContext";
import { useElementParallax } from "../../hooks/useParallax";
import TextureHook from "./TextureHook";
import "./FeaturedProjectCard.css";

interface FeaturedProjectCardProps {
  project: Project;
  staggered?: boolean;
}

export default function FeaturedProjectCard({
  project,
  staggered = false,
}: FeaturedProjectCardProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { startCardTransition } = useAppContext();
  const cardRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const parallaxY = useElementParallax(mediaRef, 14);

  const upcoming = !project.releaseDate || new Date(project.releaseDate) > new Date();
  const technologies = project.technologies || [];
  const description = project.overrideDescription || project.description;

  const openProject = () => {
    if (upcoming) return;
    if (cardRef.current) {
      cardRef.current.classList.add("card-exit");
    }
    startCardTransition(project.id.toString());
    window.setTimeout(() => {
      navigate({
        to: "/projects/$project",
        params: { project: project.id.toString() },
      });
    }, 180);
  };

  return (
    <article
      ref={cardRef}
      className={`fpc-card${staggered ? " fpc-card--staggered" : ""}${upcoming ? " fpc-card--upcoming" : ""}`}
      onClick={openProject}
      role={upcoming ? undefined : "button"}
      tabIndex={upcoming ? undefined : 0}
      onKeyDown={(e) => {
        if (!upcoming && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          openProject();
        }
      }}
    >
      {/* Media frame with subtle blue atmospheric glow + parallax */}
      <div className="fpc-media" ref={mediaRef}>
        <TextureHook slot="featured-card" />
        <div className="fpc-media-glow" aria-hidden="true" />
        <div
          className="fpc-image-wrap"
          style={{ transform: `translate3d(0, ${parallaxY * 0.45}px, 0)` }}
        >
          <img
            src={project.thumbnail}
            alt={project.name}
            className="fpc-image"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>
        {upcoming && (
          <span className="fpc-upcoming-tag">{t("projects.upcoming", "Upcoming")}</span>
        )}
      </div>

      {/* Editorial body below frame */}
      <div className="fpc-body">
        <div className="fpc-text">
          <h3 className="fpc-title">{project.name}</h3>
          <p className="fpc-desc">{description}</p>
        </div>

        <div className="fpc-footer">
          <div className="fpc-tags">
            {technologies.slice(0, 3).map((tech) => (
              <span key={tech} className="tech-chip">
                {tech}
              </span>
            ))}
            {technologies.length > 3 && (
              <span className="tech-chip">+{technologies.length - 3}</span>
            )}
          </div>

          <span className="fpc-arrow-btn" aria-hidden="true">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="fpc-arrow-icon"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </span>
        </div>
      </div>
    </article>
  );
}
