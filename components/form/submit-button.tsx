import type { ReactNode } from "react";
import { useStore } from "@tanstack/react-form";

import { cn } from "@/lib/utils";
import { useFormContext } from "./hooks";
import { Button } from "@/components/ui/button";

export function SubmitButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const form = useFormContext();
  const [isSubmitting, canSubmit] = useStore(form.store, (state) => [
    state.isSubmitting,
    state.canSubmit,
  ]);
  return (
    <Button
      data-slot="submit-button"
      type="submit"
      className={cn("w-full rounded-xl h-12", className)}
      disabled={isSubmitting || !canSubmit}
    >
      {children}
    </Button>
  );
}
