import { useTranslation } from "react-i18next";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./WhyPartnerSection.css";

const cards = [
  {
    id: "partner-1",
    variant: "1",
    textFirst: false,
    titleKey: "whyPartner.card1.title",
    descKey: "whyPartner.card1.desc",
    defaultTitle: "Native Android & KMP Craft",
    defaultDesc:
      "Clean Architecture, Jetpack Compose, and Kotlin Multiplatform apps built for smooth 60fps performance.",
  },
  {
    id: "partner-2",
    variant: "2",
    textFirst: false,
    titleKey: "whyPartner.card2.title",
    descKey: "whyPartner.card2.desc",
    defaultTitle: "Full-Stack Web Precision",
    defaultDesc:
      "Type-safe React and TypeScript interfaces paired with resilient APIs and responsive design systems.",
  },
  {
    id: "partner-3",
    variant: "3",
    textFirst: false,
    titleKey: "whyPartner.card3.title",
    descKey: "whyPartner.card3.desc",
    defaultTitle: "Maintainable Systems",
    defaultDesc:
      "Modular codebases, predictable state management, and strict lint/build discipline that scale with teams.",
  },
  {
    id: "partner-4",
    variant: "4",
    textFirst: true,
    titleKey: "whyPartner.card4.title",
    descKey: "whyPartner.card4.desc",
    defaultTitle: "Bilingual & Accessible UX",
    defaultDesc:
      "First-class RTL Arabic and LTR English support, keyboard navigation, and intentional motion.",
  },
];

export default function WhyPartnerSection() {
  const { t } = useTranslation();
  const headerRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useScrollReveal<HTMLDivElement>({ stagger: true });

  return (
    <section className="py-14 md:py-20 bg-background" id="why-partner">
      <div className="max-w-7xl mx-auto px-5 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-10 reveal-ready" ref={headerRef}>
          <span className="section-eyebrow mb-3">
            {t("whyPartner.eyebrow", "Engineering Principles")}
          </span>
          <h2 className="section-heading">
            {t("whyPartner.headingPrefix", "Why Partner")}{" "}
            <strong>{t("whyPartner.headingStrong", "With Me?")}</strong>
          </h2>
        </div>

        <div className="partner-grid reveal-stagger" ref={gridRef}>
          {cards.map((card) => (
            <article
              key={card.id}
              className={`partner-card partner-card--${card.variant}${
                card.textFirst ? " partner-card--text-top" : ""
              } reveal-ready`}
            >
              <div className="partner-card-glow" aria-hidden="true" />

              {/* Empty illustration/vector placeholder container */}
              <div
                className="partner-illustration-slot"
                data-illustration-slot={card.id}
                aria-hidden="true"
              />

              <div className="partner-card-body">
                <h3 className="partner-card-title">
                  {t(card.titleKey, card.defaultTitle)}
                </h3>
                <p className="partner-card-desc">
                  {t(card.descKey, card.defaultDesc)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
