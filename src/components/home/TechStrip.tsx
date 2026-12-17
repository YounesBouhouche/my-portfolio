import useQueryFetch from "../../hooks/useFetch";
import type { Library } from "../../types/Library";
import "./TechStrip.css";

export default function TechStrip() {
  const [libraries] = useQueryFetch<Library[]>("/db/libraries.json", "libraries");

  if (!libraries || libraries.length === 0) return null;

  return (
    <section className="tech-strip" aria-label="Technologies and libraries">
      <div className="tech-strip-inner">
        <div className="tech-strip-marquee animate-marquee">
          {[...libraries, ...libraries, ...libraries].map((lib, idx) => (
            <a
              key={`${lib.name}-${idx}`}
              href={lib.url}
              target="_blank"
              rel="noreferrer"
              className="tech-strip-item"
              title={lib.name}
              aria-label={lib.name}
            >
              {lib.icon && (
                <img
                  src={lib.icon}
                  alt={lib.name}
                  className="tech-strip-icon"
                  loading="lazy"
                  decoding="async"
                  width="36"
                  height="36"
                />
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
