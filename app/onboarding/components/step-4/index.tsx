"use client";

import Image from "next/image";
import { useEffect, useState, useCallback, useRef } from "react";
import { ArrowUpFromLine } from "lucide-react";
import { useOnboardingStore } from "@/lib/onboarding-store";
import { useFileUpload, type FileWithPreview } from "@/hooks/use-file-upload";
import { FormHeader } from "@/components/form/header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MAX_PHOTO_SIZE, ACCEPTED_IMAGE_TYPES } from "@/lib/constants";

export function Step4Photo() {
  const setPhoto = useOnboardingStore((state) => state.setPhoto);
  const [imageState, setImageState] = useState({ error: false, loading: false });
  const previewUrlRef = useRef<string | null>(null);

  const [
    { files, isDragging, errors },
    {
      removeFile,
      openFileDialog,
      getInputProps,
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      clearErrors,
    },
  ] = useFileUpload({
    accept: ACCEPTED_IMAGE_TYPES,
    maxSize: MAX_PHOTO_SIZE,
    multiple: false,
    onFilesAdded: useCallback((addedFiles: FileWithPreview[]) => {
      const newPreview = addedFiles[0]?.preview;
      if (newPreview) {
        setPhoto(newPreview);
        setImageState({ error: false, loading: true });
        previewUrlRef.current = newPreview;
      }
    }, [setPhoto]),
  });

  const previewUrl = files[0]?.preview;

  // Cleanup blob URLs on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      // Note: useFileUpload hook already handles cleanup for files in its state
      // This is a safety net for any edge cases
      if (previewUrlRef.current?.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  const handleRemove = useCallback(() => {
    // Use functional form to avoid dependency on files array
    const fileId = files[0]?.id;
    if (fileId) {
      removeFile(fileId);
    }
    setPhoto(undefined);
    setImageState({ error: false, loading: false });
  }, [files, removeFile, setPhoto]); // files needed for current file access

  const handleImageLoad = useCallback(() => {
    setImageState({ error: false, loading: false });
  }, []);

  const handleImageError = useCallback(() => {
    const currentUrl = previewUrlRef.current;
    setImageState({ error: true, loading: false });
    if (process.env.NODE_ENV === "development") {
      console.error("[Step4Photo] Failed to load image:", currentUrl);
    }
  }, []);

  const handleRetryUpload = useCallback(() => {
    setImageState({ error: false, loading: false });
    handleRemove();
    // Focus on upload button for keyboard users
    setTimeout(() => openFileDialog(), 100);
  }, [handleRemove, openFileDialog]);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="shrink-0 pb-4">
        <FormHeader
          title="Add your photo"
          description="Upload a photo so others can recognize you"
          emoji="📸" // Decorative, accessible via title/description
        />
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide p-1">
        <div className="flex flex-col md:flex-row-reverse gap-6 pb-1 min-h-full">
          {/* Right side (desktop): Buttons and instructions */}
          <div className="flex flex-col gap-4 shrink-0 md:w-56">
          {/* Buttons */}
          <div className="flex flex-col gap-3">
            <Button
              type="button"
              onClick={openFileDialog}
              variant="default"
              className="w-full h-12 rounded-xl"
            >
              {previewUrl ? "Change Image" : "Upload Image"}
            </Button>

            {previewUrl && (
              <Button
                type="button"
                onClick={handleRemove}
                variant="outline"
                className="w-full h-12 rounded-xl"
              >
                Remove Image
              </Button>
            )}
          </div>

            {/* Instructions - Always visible to reference requirements */}
            <div className="flex flex-col gap-1.5 p-3 rounded-lg border border-border bg-muted/50">
              <p className="text-xs font-medium text-foreground">
                Requirements
              </p>
              <ul className="text-xs text-muted-foreground space-y-0.5">
                <li>• Max 5MB</li>
                <li>• JPG, PNG, JPEG</li>
                <li>• Square ratio recommended</li>
              </ul>
            </div>

            {/* Error messages */}
            {errors.length > 0 && (
              <div className="flex flex-col gap-2">
                {errors.map((error) => (
                  <p key={error} className="text-xs text-destructive">
                    {error}
                  </p>
                ))}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={clearErrors}
                    className="text-xs text-muted-foreground hover:text-foreground underline"
                  >
                    Dismiss
                  </button>
                  <button
                    type="button"
                    onClick={openFileDialog}
                    className="text-xs text-primary hover:text-primary/80 underline"
                  >
                    Try again
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Left side (desktop): Image preview */}
          <div className="flex-1 flex items-start justify-center min-h-0 min-w-0 p-1">
            <div
              className={cn(
                "relative w-full aspect-square flex items-center justify-center transition-all shrink-0 rounded-xl",
                !previewUrl && "border-[0.5px] border-dashed border-border",
                isDragging && !previewUrl && "scale-[0.98] border-primary bg-accent/50",
                isDragging && previewUrl && "ring-2 ring-primary ring-offset-2"
              )}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              {previewUrl ? (
                <div className="relative w-full h-full flex items-center justify-center">
                  {imageState.loading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-muted/50 rounded-xl z-10">
                      <div className="size-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                  {imageState.error ? (
                    <div className="flex flex-col items-center gap-3 p-4 text-destructive">
                      <p className="text-sm font-medium text-center">Failed to load image</p>
                      <Button
                        type="button"
                        onClick={handleRetryUpload}
                        variant="outline"
                        size="sm"
                      >
                        Upload different image
                      </Button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={openFileDialog}
                      className={cn(
                        "relative w-full h-full rounded-xl overflow-hidden outline-none",
                        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        "md:hover:opacity-90 transition-opacity"
                      )}
                      aria-label="Change photo"
                    >
                      <Image
                        className="w-full h-full object-cover"
                        src={previewUrl}
                        alt="Profile photo preview - uploaded image"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                        quality={75}
                        onLoad={handleImageLoad}
                        onError={handleImageError}
                      />
                    </button>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={openFileDialog}
                  className={cn(
                    "w-full h-full flex flex-col items-center justify-center gap-3 p-8 outline-none rounded-xl",
                    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    "md:hover:border-primary/50 md:hover:bg-accent/50 transition-all",
                    isDragging && "opacity-50"
                  )}
                  aria-label="Upload photo"
                >
                  <div className="flex items-center justify-center size-16 rounded-lg border-[0.5px] border-border bg-muted">
                    <ArrowUpFromLine className="size-8 text-muted-foreground" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-medium text-foreground">
                      Click or drag to upload
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      JPG, PNG or JPEG (Max 5MB)
                    </p>
                  </div>
                </button>
              )}
            </div>

            <input {...getInputProps()} className="sr-only" />
            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {previewUrl ? "Photo uploaded successfully. Click change image button to upload a different photo." : "No photo uploaded. Click upload image button or drag and drop a file."}
            </div>
            <div className="sr-only" id="photo-requirements">
              Maximum file size 5 megabytes. Accepted formats: JPEG, JPG, PNG. Square aspect ratio recommended.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
