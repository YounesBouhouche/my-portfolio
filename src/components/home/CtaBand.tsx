import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import TextureHook from "../shared/TextureHook";
import "./CtaBand.css";

export default function CtaBand() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const revealRef = useScrollReveal<HTMLDivElement>();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    navigate({
      to: "/contact",
      search: trimmed ? { email: trimmed } : undefined,
    });
  };

  return (
    <section className="py-20 md:py-28 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-5 md:px-12 reveal-ready" ref={revealRef}>
        <div className="cta-band">
          <TextureHook slot="cta-band" />
          <div className="cta-band-glow" aria-hidden="true" />

          <div className="cta-band-content">
            <h2 className="cta-band-title">
              {t("ctaBand.headingPrefix", "Let’s build")}{" "}
              <strong>{t("ctaBand.headingStrong", "something scalable.")}</strong>
            </h2>
            <p className="cta-band-subtitle">
              {t(
                "ctaBand.subtitle",
                "Have an Android, React, or full-stack project in mind? Enter your email to start the conversation."
              )}
            </p>

            <form className="cta-band-form" onSubmit={handleSubmit}>
              <label htmlFor="cta-email-input" className="sr-only">
                {t("ctaBand.placeholder", "Email address")}
              </label>
              <input
                id="cta-email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("ctaBand.placeholder", "Email address")}
                className="cta-band-input"
              />
              <button type="submit" className="btn-solid cta-band-btn">
                {t("hero.cta", "Get in touch")}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
