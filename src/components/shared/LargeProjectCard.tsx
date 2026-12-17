import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import TextureHook from "./TextureHook";
import "./LargeProjectCard.css";

interface LargeProjectCardProps {
  title: string;
  description: string;
  imageUrl: string;
  projectUrl: string;
  pictureInLeft?: boolean;
  releaseDate?: string;
  technologies?: string[];
  index?: number;
  category?: string;
}

export default function LargeProjectCard({
  title,
  description,
  imageUrl,
  projectUrl,
  releaseDate,
  technologies,
  index = 1,
  category = "PROJECT",
}: LargeProjectCardProps) {
  const isUpcoming = !releaseDate || new Date(releaseDate) > new Date();
  const indexLabel = String(index).padStart(2, "0");
  const { t } = useTranslation();

  return (
    <article className="lpc-root">
      <div className="lpc-media">
        <TextureHook slot="featured-carousel" />
        <div className="lpc-media-glow" aria-hidden="true" />
        <img
          src={imageUrl}
          alt={title}
          className="lpc-image"
          draggable={false}
          loading="lazy"
          decoding="async"
        />
        {isUpcoming && (
          <div className="lpc-upcoming-badge">{t("projects.upcoming", "Upcoming")}</div>
        )}
      </div>

      <div className="lpc-content">
        <div className="lpc-meta">
          <span className="lpc-index">{indexLabel}</span>
          <span className="lpc-category">{category}</span>
          {releaseDate && !isUpcoming && (
            <span className="lpc-year">{new Date(releaseDate).getFullYear()}</span>
          )}
        </div>

        <h3 className="lpc-title">{title}</h3>
        <p className="lpc-description">{description}</p>

        {technologies && technologies.length > 0 && (
          <div className="lpc-chips">
            {technologies.slice(0, 5).map((tech) => (
              <span key={tech} className="tech-chip">
                {tech}
              </span>
            ))}
            {technologies.length > 5 && (
              <span className="tech-chip">+{technologies.length - 5}</span>
            )}
          </div>
        )}

        <div className="lpc-cta">
          <Link
            to={projectUrl}
            className="btn-solid"
            onClick={(e) => {
              if (isUpcoming) e.preventDefault();
            }}
          >
            {t(isUpcoming ? "projects.access_denied" : "projects.view_project")}
          </Link>
        </div>
      </div>
    </article>
  );
}
