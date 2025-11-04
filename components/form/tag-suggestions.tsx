import { cn } from "@/lib/utils";

interface TagSuggestionsProps {
  suggestions: readonly string[];
  selectedTags: readonly string[];
  onSelect: (tag: string) => void;
  maxCount: number;
}

export function TagSuggestions({
  suggestions,
  selectedTags,
  onSelect,
  maxCount,
}: TagSuggestionsProps) {
  // React Compiler auto-optimizes these computations
  const selectedTagsSet = new Set(selectedTags.map((tag) => tag.toLowerCase()));
  const availableSuggestions = suggestions.filter(
    (suggestion) => !selectedTagsSet.has(suggestion.toLowerCase())
  );

  if (availableSuggestions.length === 0) return null;

  const isMaxReached = selectedTags.length >= maxCount;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-foreground">Suggestions:</span>
      <div className="flex flex-wrap gap-2">
        {availableSuggestions.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => onSelect(tag)}
            disabled={isMaxReached}
            className={cn(
              "h-10 px-4 bg-secondary text-secondary-foreground",
              "rounded-xl font-medium text-sm",
              "flex items-center gap-2 transition-all duration-200",
              "hover:bg-primary hover:text-primary-foreground active:scale-[0.95]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isMaxReached && "cursor-not-allowed opacity-50"
            )}
            aria-label={`Add ${tag}`}
          >
            <span>{tag}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
