import { useState, useEffect, useRef } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useAppContext } from "../../context/AppContext";
import { usePortfolioData } from "../../hooks/usePortfolioData";

interface Command {
  id: string;
  label: string;
  category: "Navigation" | "Appearance" | "Language" | "Copy" | "Projects";
  action: () => void;
}

export default function CommandPalette() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const {
    commandPaletteOpen,
    closeCommandPalette,
    toggleTheme,
    setLocale,
  } = useAppContext();
  const { projects } = usePortfolioData();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [commandPaletteOpen]);

  useEffect(() => {
    if (commandPaletteOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [commandPaletteOpen]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
      closeCommandPalette();
    }, 900);
  };

  const baseCommands: Command[] = [
    {
      id: "nav-work",
      label: t("command.goWork", "Go to Home"),
      category: "Navigation",
      action: () => {
        navigate({ to: "/" });
        closeCommandPalette();
      },
    },
    {
      id: "nav-projects",
      label: t("command.goProjects", "Go to Projects"),
      category: "Navigation",
      action: () => {
        navigate({ to: "/projects", search: { q: "", stack: "", category: "", status: "" } });
        closeCommandPalette();
      },
    },
    {
      id: "nav-contact",
      label: t("command.goContact", "Go to Contact"),
      category: "Navigation",
      action: () => {
        navigate({ to: "/contact" });
        closeCommandPalette();
      },
    },
    {
      id: "nav-showroom",
      label: t("command.goShowroom", "Go to Showroom"),
      category: "Navigation",
      action: () => {
        navigate({ to: "/showroom" });
        closeCommandPalette();
      },
    },
    {
      id: "app-theme",
      label: t("command.toggleTheme", "Toggle Theme"),
      category: "Appearance",
      action: () => {
        toggleTheme();
        closeCommandPalette();
      },
    },
    {
      id: "lang-en",
      label: t("command.switchEn", "Switch to English"),
      category: "Language",
      action: () => {
        setLocale("en");
        closeCommandPalette();
      },
    },
    {
      id: "lang-ar",
      label: t("command.switchAr", "Switch to Arabic"),
      category: "Language",
      action: () => {
        setLocale("ar");
        closeCommandPalette();
      },
    },
    {
      id: "copy-email",
      label: t("command.copyEmail", "Copy Email"),
      category: "Copy",
      action: () => handleCopy("y.bouhouche@esi-sba.dz", "copy-email"),
    },
    {
      id: "copy-github",
      label: t("command.copyGithub", "Copy GitHub Link"),
      category: "Copy",
      action: () => handleCopy("https://github.com/YounesBouhouche", "copy-github"),
    },
    {
      id: "copy-linkedin",
      label: t("command.copyLinkedin", "Copy LinkedIn Link"),
      category: "Copy",
      action: () => handleCopy("https://www.linkedin.com/in/younesbouh05", "copy-linkedin"),
    },
  ];

  const projectCommands: Command[] = projects.map((p) => ({
    id: `proj-${p.id}`,
    label: `Project: ${p.name}`,
    category: "Projects",
    action: () => {
      navigate({ to: "/projects/$project", params: { project: p.id.toString() } });
      closeCommandPalette();
    },
  }));

  const allCommands = [...baseCommands, ...projectCommands];

  const filteredCommands = allCommands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase())
  );

  const groupedCommands = filteredCommands.reduce((acc, cmd) => {
    if (!acc[cmd.category]) acc[cmd.category] = [];
    acc[cmd.category].push(cmd);
    return acc;
  }, {} as Record<string, Command[]>);

  const flattendItems = Object.values(groupedCommands).flat();

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" && flattendItems.length > 0) {
      e.preventDefault();
      setSelectedIndex((i) => (i + 1) % flattendItems.length);
    } else if (e.key === "ArrowUp" && flattendItems.length > 0) {
      e.preventDefault();
      setSelectedIndex((i) => (i - 1 + flattendItems.length) % flattendItems.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (flattendItems[selectedIndex]) {
        flattendItems[selectedIndex].action();
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeCommandPalette();
    }
  };

  useEffect(() => {
    if (listRef.current) {
      const activeEl = listRef.current.querySelector('[aria-selected="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ block: "nearest" });
      }
    }
  }, [selectedIndex]);

  if (!commandPaletteOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
      onClick={closeCommandPalette}
    >
      <div
        className="w-full max-w-xl bg-surface border border-border shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b border-border gap-2">
          <span className="font-mono text-primary text-sm">{">"}</span>
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent border-none py-3.5 text-ink outline-none font-mono text-sm placeholder:text-ink-muted"
            placeholder={t("command.placeholder", "Type a command or search...")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            type="button"
            onClick={closeCommandPalette}
            className="text-ink-muted hover:text-ink px-2 py-1 border border-border font-mono text-[11px]"
          >
            ESC
          </button>
        </div>

        <div ref={listRef} className="max-h-[60vh] overflow-y-auto py-2">
          {flattendItems.length === 0 ? (
            <div className="px-4 py-8 text-center text-ink-muted font-mono text-sm">
              {t("command.noResults", "No commands found.")}
            </div>
          ) : (
            Object.entries(groupedCommands).map(([category, items]) => (
              <div key={category} className="mb-3 last:mb-0">
                <div className="px-4 py-1 text-[0.65rem] font-mono text-ink-muted uppercase tracking-widest">
                  {category}
                </div>
                {items.map((cmd) => {
                  const index = flattendItems.findIndex((i) => i.id === cmd.id);
                  const isSelected = index === selectedIndex;
                  return (
                    <div
                      key={cmd.id}
                      className={`px-4 py-2.5 flex items-center justify-between cursor-pointer font-body text-sm transition-colors ${
                        isSelected
                          ? "bg-primary-dim text-ink"
                          : "text-ink-secondary hover:bg-surface-raised"
                      }`}
                      onClick={() => cmd.action()}
                      onMouseEnter={() => setSelectedIndex(index)}
                      aria-selected={isSelected}
                    >
                      <span className="flex items-center gap-2">
                        {isSelected && <span className="w-1.5 h-1.5 bg-primary inline-block" />}
                        {cmd.label}
                      </span>
                      {copiedId === cmd.id && (
                        <span className="text-primary font-mono text-xs">
                          {t("command.copied", "Copied!")}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
