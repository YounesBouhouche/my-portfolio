import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useAppContext } from "../../context/AppContext";
import LogoAnimation from "../shared/LogoAnimation";
import "./NavBar.css";
import { useTranslation } from "react-i18next";

const navLinks = [
  { key: "home", labelKey: "nav.homeLabel", fallback: "Home", url: "/" },
  { key: "projects", labelKey: "nav.projectsLabel", fallback: "Projects", url: "/projects" },
  { key: "contact", labelKey: "nav.contactLabel", fallback: "Contact", url: "/contact" },
];

export default function NavBar() {
  const { theme, toggleTheme, locale, setLocale, toggleCommandPalette } = useAppContext();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentPath]);

  const isActive = (url: string) => {
    if (url === "/") return currentPath === "/";
    return currentPath.startsWith(url);
  };

  return (
    <>
      <nav
        className={`navbar${isScrolled ? " navbar--scrolled" : ""}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="nav-inner">
          {/* Start: Logo + Name */}
          <Link to="/" className="nav-logo" aria-label="Home">
            <LogoAnimation size={32} className="nav-logo-animation" />
            <span className="nav-brand-name">{t("footer.name", "Younes Bouhouche")}</span>
          </Link>

          {/* Center: Nav Links (no numbers) */}
          <ul className="nav-links" role="list">
            {navLinks.map((link) => {
              const active = isActive(link.url);
              return (
                <li key={link.url} className="nav-item">
                  <Link
                    to={link.url}
                    className={`nav-link${active ? " nav-link--active" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    <span className="nav-link-label">{t(link.labelKey, link.fallback)}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* End: Controls + Primary CTA + Download CV */}
          <div className="nav-controls">
            <button
              type="button"
              className="nav-icon-btn nav-ctrl-k"
              onClick={toggleCommandPalette}
              aria-label="Open command palette (Ctrl+K)"
              id="nav-command-palette-btn"
              title="Ctrl+K"
            >
              <span>⌘K</span>
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => setLocale(locale === "en" ? "ar" : "en")}
              aria-label={`Switch to ${locale === "en" ? "Arabic" : "English"}`}
              id="nav-locale-toggle"
            >
              {locale === "en" ? "AR" : "EN"}
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              id="nav-theme-toggle"
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <Link to="/contact" className="nav-cta hidden md:inline-flex">
              {t("hero.cta", "Get in touch")}
            </Link>

            <a
              href="/assets/cv/document.pdf"
              target="_blank"
              rel="noreferrer"
              className="nav-cv hidden md:inline-flex"
            >
              {t("hero.cvButton", "Download CV")}
            </a>

            <button
              type="button"
              className={`nav-hamburger${isMobileMenuOpen ? " open" : ""}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
              id="nav-mobile-menu-btn"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`nav-mobile-overlay${isMobileMenuOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <ul className="nav-mobile-links" role="list">
          {navLinks.map((link) => {
            const active = isActive(link.url);
            return (
              <li key={link.url}>
                <Link
                  to={link.url}
                  className={`nav-mobile-link${active ? " active" : ""}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                >
                  <span>{t(link.labelKey, link.fallback)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="nav-mobile-controls">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => setLocale(locale === "en" ? "ar" : "en")}
            id="nav-mobile-locale"
          >
            {locale === "en" ? "العربية" : "English"}
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={toggleTheme}
            id="nav-mobile-theme"
          >
            {theme === "dark" ? t("nav.lightMode", "Light") : t("nav.darkMode", "Dark")}
          </button>
        </div>
        <div className="flex flex-col gap-3 mt-4">
          <Link
            to="/contact"
            className="btn-solid w-full"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {t("hero.cta", "Get in touch")}
          </Link>
          <a
            href="/assets/cv/document.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost w-full"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {t("hero.cvButton", "Download CV")}
          </a>
        </div>
      </div>
    </>
  );
}
