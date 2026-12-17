import { useEffect, useState } from "react";
import type { Skill } from "../../types/Skill";
import { useTranslation } from "react-i18next";

interface SkillGanttChartProps {
  category: string;
  skills: Skill[];
  onSkillClick?: (skill: Skill) => void;
}

export default function SkillGanttChart({
  category,
  skills,
  onSkillClick,
}: SkillGanttChartProps) {
  const { t } = useTranslation();

  return (
    <div className="bg-surface border border-border p-6 md:p-8">
      <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
        <h3 className="text-sm font-mono font-semibold text-ink uppercase tracking-widest">
          {t("skills." + category)}
        </h3>
        <span className="font-mono text-xs text-ink-muted">
          {skills.length}
        </span>
      </div>

      <div className="space-y-4">
        {skills.map((skill, index) => (
          <SkillRow
            key={skill.name}
            skill={skill}
            index={index}
            onSkillClick={onSkillClick}
          />
        ))}
      </div>
    </div>
  );
}

function SkillRow({
  skill,
  index,
  onSkillClick,
}: {
  skill: Skill;
  index: number;
  onSkillClick?: (skill: Skill) => void;
}) {
  const { t } = useTranslation();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(skill.level);
    }, 120 + index * 45);
    return () => clearTimeout(timer);
  }, [skill.level, index]);

  const getLevelText = (level: number) => {
    if (level >= 90) return "expert";
    if (level >= 70) return "advanced";
    if (level >= 50) return "intermediate";
    return "beginner";
  };

  const hasResources = Boolean(skill.resources && skill.resources.length > 0);

  return (
    <div
      className={`flex flex-col md:flex-row md:items-center gap-2 md:gap-6 group ${
        hasResources ? "cursor-pointer" : ""
      }`}
      onClick={() => hasResources && onSkillClick?.(skill)}
      role={hasResources ? "button" : undefined}
      tabIndex={hasResources ? 0 : undefined}
      onKeyDown={(e) => {
        if (hasResources && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSkillClick?.(skill);
        }
      }}
    >
      {/* Skill Label */}
      <div className="w-44 shrink-0 flex items-center gap-3">
        {skill.icon && (
          <div className="w-6 h-6 flex items-center justify-center bg-surface-raised border border-border p-1 shrink-0">
            <img
              src={skill.icon}
              alt={skill.name}
              className="w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity"
            />
          </div>
        )}
        <span
          className="font-body font-medium text-ink-secondary group-hover:text-ink transition-colors text-sm truncate"
          dir="ltr"
        >
          {skill.name}
        </span>
      </div>

      {/* Square Progress Track */}
      <div className="flex-grow h-3 bg-surface-raised border border-border relative overflow-hidden">
        <div
          className="h-full transition-all duration-700 ease-out bg-primary"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      {/* Level + Percentage */}
      <div className="flex items-center justify-end gap-3 shrink-0">
        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
          {t("skills." + getLevelText(skill.level))}
        </span>
        <span className="w-10 text-end font-mono text-xs text-ink-secondary group-hover:text-primary transition-colors">
          {skill.level}%
        </span>
      </div>
    </div>
  );
}
