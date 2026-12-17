import { useTranslation } from "react-i18next";
import { useNavigate } from "@tanstack/react-router";

export default function NotFoundPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-72px)] bg-background flex flex-col pt-32 pb-20 px-6 items-center">
      <div className="max-w-2xl mx-auto w-full text-center mb-10">
        <span className="section-eyebrow mb-3">404</span>
        <h1 className="font-heading text-6xl md:text-8xl font-light mb-3 text-ink leading-none">
          {t("notFound.title", "404")}
          <span className="text-primary">.</span>
        </h1>
      </div>

      <div className="max-w-2xl mx-auto w-full bg-surface border border-border">
        <div className="bg-surface-raised border-b border-border px-4 py-3 flex items-center justify-between">
          <span className="font-mono text-xs text-primary">status: 404</span>
          <span className="font-mono text-xs text-ink-muted" dir="ltr">
            younes-portfolio
          </span>
        </div>

        <div className="p-6 md:p-8 font-mono text-sm leading-relaxed text-ink-secondary">
          <div className="mb-6 text-ink">
            {"> "}
            {t(
              "notFound.message",
              "The page you're looking for has been moved or never existed."
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => navigate({ to: "/" })}
              className="btn-solid"
            >
              {t("notFound.goHome", "Go Home")}
            </button>
            <button
              type="button"
              onClick={() =>
                navigate({
                  to: "/projects",
                  search: { q: "", stack: "", category: "", status: "" },
                })
              }
              className="btn-ghost"
            >
              {t("notFound.goProjects", "Browse Projects")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
