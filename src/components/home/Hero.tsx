import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useTypewriter } from "../../hooks/useTypewriter";
import { useParallax } from "../../hooks/useParallax";
import TextureHook from "../shared/TextureHook";
import "./Hero.css";

export default function Hero() {
  const { t } = useTranslation();
  const portraitOffset = useParallax(0.14);
  const { displayedFirst, displayedSecond, prefix, cursorOn, isTypingComplete } =
    useTypewriter();

  const [displayedPrefix, setDisplayedPrefix] = useState(prefix);
  const [prefixPhase, setPrefixPhase] = useState<"idle" | "exiting" | "entering">("idle");

  useEffect(() => {
    if (prefix === displayedPrefix) return;

    setPrefixPhase("exiting");
    const exitTimer = window.setTimeout(() => {
      setDisplayedPrefix(prefix);
      setPrefixPhase("entering");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setPrefixPhase("idle");
        });
      });
    }, 180);

    return () => window.clearTimeout(exitTimer);
  }, [prefix, displayedPrefix]);

  return (
    <section className="hero-section">
      {/* Empty hook for custom background texture */}
      <TextureHook slot="hero" className="hero-texture-slot" />

      {/* Atmospheric blue radial glow behind portrait */}
      <div className="hero-glow-orb" aria-hidden="true" />

      {/* Portrait on end side with subtle parallax */}
      <div
        className="hero-portrait-wrap"
        style={{ transform: `translate3d(0, ${portraitOffset * 0.4}px, 0)` }}
        aria-hidden="true"
      >
        <img
          src="/assets/png/me_new.webp"
          alt=""
          className="hero-bg-img"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      {/* Gradient readability vignette */}
      <div className="hero-gradient-overlay" aria-hidden="true" />

      <div className="hero-container">
        <div className="hero-content-stack">
          {/* Sliding up/down + fade in/out prefix label */}
          <div className="hero-prefix-mask" aria-live="polite">
            <div className={`hero-prefix hero-prefix--${prefixPhase}`}>
              {displayedPrefix}
            </div>
          </div>

          {/* Fixed-size typewriter headline container — separate lines, zero layout shift */}
          <div className="hero-headline-box">
            <h1 className="hero-headline" aria-label={`${displayedFirst} ${displayedSecond}`}>
              <span className="hero-headline-line hero-headline-light">
                {displayedFirst}
                {cursorOn === "first" && <span className="cursor-blink" aria-hidden="true" />}
              </span>
              <span className="hero-headline-line hero-headline-bold">
                {displayedSecond}
                {(cursorOn === "second" || (cursorOn === "none" && isTypingComplete)) && (
                  <span className="cursor-blink" aria-hidden="true" />
                )}
              </span>
            </h1>
          </div>

          {/* Existing role / bio subtitle */}
          <p className="hero-subtitle">{t("hero.role")}</p>

          {/* Two-button CTA row matching reference */}
          <div className="hero-cta-group">
            <Link to="/contact" className="btn-solid">
              {t("hero.cta", "Get in touch")}
            </Link>
            <a
              href="/assets/cv/document.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              {t("hero.cvButton", "Download CV")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
