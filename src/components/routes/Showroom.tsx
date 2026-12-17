import { useState } from "react";
import { useTranslation } from "react-i18next";
import TextureHook from "../shared/TextureHook";
import "./Showroom.css";

const showroomItems = [
  {
    id: 1,
    title: "Neon Cityscape",
    description: "Illustrated city skyline study.",
    image: "https://placehold.co/600x400/09090b/0088C1?text=Cityscape",
    tags: ["Vector", "Illustration"],
  },
  {
    id: 2,
    title: "Abstract Geometric",
    description: "Exploration of shapes and sharp angles.",
    image: "https://placehold.co/600x800/09090b/0088C1?text=Geometric",
    tags: ["Abstract", "Geometry", "Minimal"],
  },
  {
    id: 3,
    title: "Logo Design Concept",
    description: "Modern minimalist logo for a tech startup.",
    image: "https://placehold.co/500x500/09090b/0088C1?text=Logo+Concept",
    tags: ["Logo", "Branding"],
  },
  {
    id: 4,
    title: "Character Illustration",
    description: "Flat design character study.",
    image: "https://placehold.co/400x600/09090b/0088C1?text=Character",
    tags: ["Character", "Flat Design"],
  },
  {
    id: 5,
    title: "Icon Set",
    description: "Custom icon set for a web application.",
    image: "https://placehold.co/800x400/09090b/0088C1?text=Icon+Set",
    tags: ["Icons", "UI Assets"],
  },
  {
    id: 6,
    title: "Typography Experiment",
    description: "Custom lettering and typography layout.",
    image: "https://placehold.co/600x600/09090b/0088C1?text=Typography",
    tags: ["Typography", "Lettering"],
  },
];

export default function Showroom() {
  const { t } = useTranslation();
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  return (
    <div className="showroom-page min-h-screen bg-background text-ink pt-24">
      <div className="relative py-16 px-6 text-center overflow-hidden border-b border-border">
        <TextureHook slot="showroom-hero" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="section-eyebrow mb-3">
            {t("showroom.eyebrow", "Visual Archive")}
          </span>
          <h1 className="section-heading mb-4">
            {t("showroom.headingPrefix", "Design")}{" "}
            <strong>{t("showroom.headingStrong", "Showroom")}</strong>
          </h1>
          <p className="text-base md:text-lg text-ink-secondary max-w-2xl mx-auto">
            {t(
              "showroom.subtitle",
              "A curated collection of vector art, illustrations, and design experiments."
            )}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-12 py-16">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {showroomItems.map((item) => (
            <div
              key={item.id}
              className="break-inside-avoid group relative cursor-pointer"
              onClick={() => setSelectedItem(item.id)}
            >
              <div className="relative overflow-hidden border border-border bg-surface hover:border-primary transition-colors duration-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-6">
                  <h3 className="text-xl font-heading font-semibold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-zinc-300 text-sm mb-3">{item.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, idx) => (
                      <span key={idx} className="tech-chip tech-chip--accent">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedItem !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] bg-surface border border-border p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute -top-11 inset-inline-end-0 text-white hover:text-primary transition-colors p-1"
              onClick={() => setSelectedItem(null)}
              aria-label="Close lightbox"
            >
              <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {(() => {
              const item = showroomItems.find((i) => i.id === selectedItem);
              if (!item) return null;

              return (
                <div className="flex flex-col h-full">
                  <div className="flex-1 overflow-auto flex items-center justify-center bg-background p-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-w-full max-h-[70vh] object-contain"
                    />
                  </div>
                  <div className="p-6 bg-surface border-t border-border">
                    <div className="flex flex-wrap justify-between items-start gap-4">
                      <div>
                        <h2 className="text-2xl font-heading font-semibold text-ink mb-2">
                          {item.title}
                        </h2>
                        <p className="text-ink-secondary">{item.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag, idx) => (
                          <span key={idx} className="tech-chip">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
