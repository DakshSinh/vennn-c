import type { AnyFieldMeta } from "@tanstack/react-form";
import { toast } from "sonner";
import { useEffect, useRef } from "react";

interface FieldErrorProps {
  meta: AnyFieldMeta;
}

export function FieldError({ meta }: FieldErrorProps) {
  const lastErrorRef = useRef<string | null>(null);
  const toastIdRef = useRef<string | number | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Clear pending timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // Reset if field is untouched or has no errors
    if (!meta.isTouched || meta.errors.length === 0) {
      lastErrorRef.current = null;
      return;
    }

    const currentError = meta.errors[0];
    if (!currentError) return;

    // Get error message (handle both string and object formats)
    const errorMessage =
      typeof currentError === "string" ? currentError : currentError.message;

    // Only show toast if error message changed
    if (errorMessage && errorMessage !== lastErrorRef.current) {
      // Debounce: wait 500ms before showing toast
      timeoutRef.current = setTimeout(() => {
        // Dismiss previous toast if exists
        if (toastIdRef.current) {
          toast.dismiss(toastIdRef.current);
        }

        // Show new toast and store its ID
        toastIdRef.current = toast.error(errorMessage, {
          duration: 3000,
        });

        lastErrorRef.current = errorMessage;
      }, 500);
    }

    // Cleanup timeout on unmount or dependency change
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [meta.isTouched, meta.errors]);

  return null;
}
