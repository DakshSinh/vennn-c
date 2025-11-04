"use client";

import { useState, useMemo } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { INTERESTS } from "@/lib/constants";
import { INTEREST_MAX_COUNT } from "@/schemas";
import { SuggestCategoryDialog } from "./suggest-category-dialog";

interface InterestSelectorProps {
  interests: string[];
  onChange: (interests: string[]) => void;
}

export function InterestSelector({
  interests,
  onChange,
}: InterestSelectorProps) {
  const [showSuggestDialog, setShowSuggestDialog] = useState(false);
  const selectedInterestsSet = useMemo(() => new Set(interests), [interests]);

  const isMaxReached = useMemo(
    () => interests.length >= INTEREST_MAX_COUNT,
    [interests.length]
  );

  const toggleInterest = (id: string) => {
    const isSelected = selectedInterestsSet.has(id);
    if (isSelected) {
      onChange(interests.filter((i) => i !== id));
    } else {
      if (isMaxReached) return;
      onChange([...interests, id]);
    }
  };

  return (
    <>
      <div className="flex-1 h-full w-full overflow-y-auto scrollbar-hide p-1">
        <div className="space-y-4 pb-1">
          {INTERESTS.map((interest) => {
            const isSelected = selectedInterestsSet.has(interest.id);
            const isDisabled = !isSelected && isMaxReached;
            const Icon = interest.icon;

            return (
              <button
                key={interest.id}
                type="button"
                onClick={() => toggleInterest(interest.id)}
                disabled={isDisabled}
                aria-label={`${interest.label}: ${interest.description}`}
                aria-pressed={isSelected}
                aria-disabled={isDisabled}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-200",
                  "border-[0.5px] active:scale-[0.98]",
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary"
                    : isDisabled
                    ? "bg-muted/50 border-border opacity-50 cursor-not-allowed"
                    : "bg-background border-border hover:border-primary/30 hover:bg-primary/5"
                )}
              >
                {/* Icon - Left side */}
                <div
                  className={cn(
                    "flex items-center justify-center size-10 rounded-lg border-[0.5px] shrink-0",
                    isSelected
                      ? "bg-primary-foreground/10 border-primary-foreground/20"
                      : "bg-muted border-border"
                  )}
                >
                  <Icon className="size-5" />
                </div>

                {/* Content - Right side */}
                <div className="flex flex-col items-start gap-1 text-left flex-1 min-w-0">
                  <h3
                    className={cn(
                      "font-semibold text-sm leading-tight",
                      isSelected ? "text-primary-foreground" : "text-foreground"
                    )}
                  >
                    {interest.label}
                  </h3>
                  <p
                    className={cn(
                      "text-xs leading-relaxed",
                      isSelected
                        ? "text-primary-foreground/80"
                        : "text-muted-foreground"
                    )}
                  >
                    {interest.description}
                  </p>
                </div>
              </button>
            );
          })}

          {/* Suggest Category Button */}
          <button
            type="button"
            onClick={() => setShowSuggestDialog(true)}
            aria-label="Suggest a new category"
            className={cn(
              "w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-200",
              "border-[0.5px] border-dashed active:scale-[0.98]",
              "bg-background border-border hover:border-primary/30 hover:bg-primary/5"
            )}
          >
            {/* Icon - Left side */}
            <div
              className={cn(
                "flex items-center justify-center size-10 rounded-lg border-[0.5px] shrink-0",
                "bg-muted border-border"
              )}
            >
              <Plus className="size-5" />
            </div>

            {/* Content - Right side */}
            <div className="flex flex-col items-start gap-1 text-left flex-1 min-w-0">
              <h3
                className={cn(
                  "font-semibold text-sm leading-tight",
                  "text-foreground"
                )}
              >
                Suggest a category
              </h3>
              <p
                className={cn(
                  "text-xs leading-relaxed",
                  "text-muted-foreground"
                )}
              >
                Don&apos;t see what you&apos;re looking for?
              </p>
            </div>
          </button>
        </div>
      </div>

      <SuggestCategoryDialog
        open={showSuggestDialog}
        onOpenChange={setShowSuggestDialog}
      />
    </>
  );
}