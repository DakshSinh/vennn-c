"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { FieldError } from "./field-error";
import { useFieldContext } from "./hooks";
import { Field, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { TagSuggestions } from "./tag-suggestions";
import { TAG_MAX_COUNT } from "@/schemas";

interface FieldTagInputProps {
  label: string;
  placeholder: string;
  className?: string;
  suggestions?: readonly string[];
}

export function FieldTagInput({
  label,
  placeholder,
  className,
  suggestions = [],
}: FieldTagInputProps) {
  const field = useFieldContext<string[]>();
  const [inputValue, setInputValue] = useState("");

  const tags = field.state.value;
  const isMaxReached = tags.length >= TAG_MAX_COUNT;

  const addTag = (text: string) => {
    const trimmed = text.trim();

    if (!trimmed) return;

    if (isMaxReached) {
      toast.info(`Maximum ${TAG_MAX_COUNT} tags allowed`);
      return;
    }

    // Duplicate check (case-insensitive)
    if (tags.some((t) => t.toLowerCase() === trimmed.toLowerCase())) {
      toast.info("This tag is already added");
      return;
    }

    field.handleChange([...tags, trimmed]);
    setInputValue("");
  };

  const removeTag = (tag: string) => {
    field.handleChange(tags.filter((t) => t !== tag));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag(inputValue);
    }
  };

  return (
    <FieldSet className={cn("flex flex-col h-full", className)}>
      <Field className="flex flex-col h-full">
        <FieldLabel htmlFor={field.name} className="sr-only">
          {label}
        </FieldLabel>

        <div className="flex-1 h-full min-h-0 overflow-y-auto scrollbar-hide p-1">
          <div className="flex flex-col gap-4 pb-1">
            {/* Input Row - Now scrollable with content */}
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                id={field.name}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={field.handleBlur}
                placeholder={placeholder}
                className="h-12 rounded-xl w-full sm:flex-1 transition-all duration-200"
              />
              <Button
                type="button"
                onClick={() => addTag(inputValue)}
                disabled={isMaxReached}
                className={cn(
                  "size-12 min-w-12 rounded-xl w-full sm:w-auto transition-all duration-200",
                  isMaxReached && "cursor-not-allowed opacity-50"
                )}
                aria-label="Add tag"
              >
                <Plus className="size-4 stroke-[2.5]" />
                <span className="sm:hidden">Add</span>
              </Button>
            </div>

            {/* Selected Tags */}
            {tags.length > 0 && (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium text-foreground">
                  Your tags
                </span>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => removeTag(tag)}
                      className={cn(
                        "h-10 px-4 bg-primary text-primary-foreground",
                        "rounded-xl font-medium text-sm",
                        "flex items-center gap-2 transition-all duration-200",
                        "hover:bg-destructive active:scale-[0.95]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      )}
                      aria-label={`Remove ${tag}`}
                    >
                      <span>{tag}</span>
                      <X className="size-4 stroke-[2.5]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Suggested Tags */}
            {suggestions.length > 0 && (
              <TagSuggestions
                suggestions={suggestions}
                selectedTags={tags}
                onSelect={addTag}
                maxCount={TAG_MAX_COUNT}
              />
            )}

            {/* Form-level validation error */}
            <FieldError meta={field.state.meta} />
          </div>
        </div>
      </Field>
    </FieldSet>
  );
}
