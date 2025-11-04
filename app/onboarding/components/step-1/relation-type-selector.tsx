"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import type {
  RelationTypeEnum,
  RelationConfig,
  CommitmentLevelEnum,
} from "@/schemas";
import { Hammer, FlaskConical, Heart, Waves, Zap, Flame } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { DatingInfoDialog } from "./dating-info-dialog";

interface RelationOption {
  value: RelationTypeEnum;
  label: string;
  description: string;
  icon: LucideIcon;
  needsCommitment: boolean;
}

const RELATION_OPTIONS: RelationOption[] = [
  {
    value: "research",
    label: "Research",
    description: "Collaborate with researchers and academics",
    icon: FlaskConical,
    needsCommitment: true,
  },
  {
    value: "startup",
    label: "Startup",
    description: "Connect with founders and entrepreneurs",
    icon: Hammer,
    needsCommitment: true,
  },
  {
    value: "dating",
    label: "Dating",
    description: "Meet new people and build connections",
    icon: Heart,
    needsCommitment: false,
  },
];

const COMMITMENT_LEVELS: {
  value: CommitmentLevelEnum;
  label: string;
  icon: LucideIcon;
}[] = [
  { value: "low", label: "Low", icon: Waves },
  { value: "mid", label: "Mid", icon: Zap },
  { value: "high", label: "High", icon: Flame },
];

interface RelationTypeSelectorProps {
  relations: RelationConfig[];
  onChange: (relations: RelationConfig[]) => void;
}

export function RelationTypeSelector({
  relations,
  onChange,
}: RelationTypeSelectorProps) {
  const [showDatingInfo, setShowDatingInfo] = useState(false);
  const scrollToRelationRef = useRef<RelationTypeEnum | null>(null);
  const commitmentRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle scrolling when a new relation with commitment is added
  useEffect(() => {
    if (scrollToRelationRef.current) {
      const commitmentEl = commitmentRefs.current[scrollToRelationRef.current];
      if (commitmentEl && containerRef.current) {
        commitmentEl.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
      // Reset the scroll trigger
      scrollToRelationRef.current = null;
    }
  }, [relations]);

  // Cleanup refs when relations are removed
  useEffect(() => {
    const currentTypes = new Set(relations.map(r => r.type));
    Object.keys(commitmentRefs.current).forEach(key => {
      if (!currentTypes.has(key as RelationTypeEnum)) {
        delete commitmentRefs.current[key];
      }
    });
  }, [relations]);

  const toggleRelation = (value: RelationTypeEnum) => {
    const existing = relations.find((r) => r.type === value);

    if (existing) {
      // Remove the relation
      onChange(relations.filter((r) => r.type !== value));
    } else {
      // Add the relation with default commitment if needed
      const option = RELATION_OPTIONS.find((o) => o.value === value);
      if (option?.needsCommitment) {
        onChange([
          ...relations,
          { type: value as "research" | "startup", commitment: "mid" },
        ]);
        // Trigger scroll after state update
        scrollToRelationRef.current = value;
      } else {
        // Show info dialog for dating
        if (value === "dating") {
          setShowDatingInfo(true);
        }
        onChange([...relations, { type: value as "dating" }]);
      }
    }
  };

  const updateCommitment = (
    type: "research" | "startup",
    commitment: CommitmentLevelEnum
  ) => {
    onChange(
      relations.map((r) =>
        r.type === type && "commitment" in r
          ? { ...r, commitment }
          : r
      )
    );
  };

  return (
    <>
      <DatingInfoDialog
        open={showDatingInfo}
        onOpenChange={setShowDatingInfo}
      />
      <div
        ref={containerRef}
        className="flex-1 h-full w-full overflow-y-auto scrollbar-hide p-1"
      >
        <div className="space-y-4 pb-1">
          {RELATION_OPTIONS.map((option) => {
            const relation = relations.find((r) => r.type === option.value);
            const isSelected = !!relation;
            const Icon = option.icon;

            return (
              <div key={option.value} className="space-y-4">
                <button
                  type="button"
                  onClick={() => toggleRelation(option.value)}
                  aria-pressed={isSelected}
                  aria-label={`${option.label}: ${option.description}`}
                  className={cn(
                    "w-full rounded-xl px-4 py-4 transition-all duration-200",
                    "flex flex-col items-center justify-center text-center gap-4",
                    "border-[0.5px] hover:border-primary/30 active:scale-[0.98]",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background border-border"
                  )}
                >
                  {/* Icon */}
                  <div
                    className={cn(
                      "flex items-center justify-center size-12 rounded-lg border-[0.5px] shrink-0",
                      isSelected
                        ? "bg-primary-foreground/10 border-primary-foreground/20"
                        : "bg-muted border-border"
                    )}
                  >
                    <Icon className="size-6" />
                  </div>

                  {/* Content */}
                  <div className="space-y-1">
                    <h3
                      className={cn(
                        "font-semibold text-base",
                        isSelected
                          ? "text-primary-foreground"
                          : "text-foreground"
                      )}
                    >
                      {option.label}
                    </h3>
                    <p
                      className={cn(
                        "text-sm leading-relaxed",
                        isSelected
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground"
                      )}
                    >
                      {option.description}
                    </p>
                  </div>
                </button>

                {/* Commitment Level Selector - Only for research/startup when selected */}
                {isSelected &&
                  option.needsCommitment &&
                  relation &&
                  "commitment" in relation && (
                    <div
                      ref={(el) => {
                        commitmentRefs.current[option.value] = el;
                      }}
                      className="animate-in fade-in slide-in-from-top-2 duration-200 space-y-2"
                    >
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">
                          Interest level
                        </p>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {COMMITMENT_LEVELS.map((level) => {
                          const LevelIcon = level.icon;
                          const isActive = relation.commitment === level.value;

                          return (
                            <button
                              key={level.value}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateCommitment(
                                  option.value as "research" | "startup",
                                  level.value
                                );
                              }}
                              aria-pressed={isActive}
                              aria-label={`Set interest level to ${level.label}`}
                              className={cn(
                                "group relative flex flex-col items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all duration-200",
                                "border-[0.5px] active:scale-[0.98]",
                                isActive
                                  ? "bg-primary/5 dark:bg-primary/10 border-primary/40"
                                  : "bg-background border-border hover:border-primary/30 hover:bg-primary/5"
                              )}
                            >
                              <LevelIcon
                                className={cn(
                                  "size-5 transition-colors shrink-0",
                                  isActive
                                    ? "text-primary"
                                    : "text-muted-foreground group-hover:text-foreground"
                                )}
                              />
                              <span
                                className={cn(
                                  "text-xs font-medium transition-colors",
                                  isActive
                                    ? "text-primary"
                                    : "text-muted-foreground group-hover:text-foreground"
                                )}
                              >
                                {level.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}