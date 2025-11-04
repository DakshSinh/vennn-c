"use client";

import { useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

interface SuggestCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SuggestCategoryDialog({
  open,
  onOpenChange,
}: SuggestCategoryDialogProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [suggestion, setSuggestion] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!suggestion.trim()) return;

    setIsSubmitting(true);
    // TODO: Implement submission logic (e.g., send to backend/analytics)
    console.log("Category suggestion:", suggestion);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 500));

    setIsSubmitting(false);
    setSuggestion("");
    onOpenChange(false);
  };

  const content = (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground leading-relaxed">
        Don&apos;t see a category that fits? Let us know what&apos;s missing and we&apos;ll
        consider adding it.
      </p>

      <div className="space-y-2">
        <Input
          placeholder="e.g., Music & Audio Production"
          value={suggestion}
          onChange={(e) => setSuggestion(e.target.value)}
          className="h-12 rounded-xl transition-all duration-200"
          maxLength={50}
        />
        <p className="text-xs text-muted-foreground">
          {suggestion.length}/50 characters
        </p>
      </div>
    </div>
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader className="space-y-2">
            <DialogTitle className="text-xl font-semibold">
              Suggest a category
            </DialogTitle>
            <DialogDescription className="sr-only">
              Suggest a new interest category
            </DialogDescription>
          </DialogHeader>
          <div className="pt-2">{content}</div>
          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 h-12 rounded-xl transition-all duration-200"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!suggestion.trim() || isSubmitting}
              className="flex-1 h-12 rounded-xl transition-all duration-200"
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className="space-y-2">
          <DrawerTitle className="text-xl font-semibold">
            Suggest a category
          </DrawerTitle>
          <DrawerDescription className="sr-only">
            Suggest a new interest category
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 pb-2">{content}</div>
        <DrawerFooter className="pt-4">
          <Button
            onClick={handleSubmit}
            disabled={!suggestion.trim() || isSubmitting}
            className="size-full h-12 rounded-xl transition-all duration-200"
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </Button>
          <DrawerClose asChild>
            <Button
              variant="outline"
              className="size-full h-12 rounded-xl transition-all duration-200"
            >
              Cancel
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
