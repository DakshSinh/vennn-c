"use client";

import { useMediaQuery } from "@/hooks/use-media-query";
import { Button } from "@/components/ui/button";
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

interface DatingInfoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DatingInfoDialog({
  open,
  onOpenChange,
}: DatingInfoDialogProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const content = (
    <div className="space-y-4">
      {/* Steps */}
      <div className="space-y-4">
        <div className="flex gap-4 items-start">
          <span className="inline-flex items-center justify-center size-6 rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0 mt-1">
            1
          </span>
          <p className="text-sm text-foreground leading-relaxed">
            Send a request to someone you&apos;re interested in
          </p>
        </div>
        <div className="flex gap-4 items-start">
          <span className="inline-flex items-center justify-center size-6 rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0 mt-1">
            2
          </span>
          <p className="text-sm text-foreground leading-relaxed">
            Your request stays hidden from them
          </p>
        </div>
        <div className="flex gap-4 items-start">
          <span className="inline-flex items-center justify-center size-6 rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0 mt-1">
            3
          </span>
          <p className="text-sm text-foreground leading-relaxed">
            If they send you a request too, you both get matched
          </p>
        </div>
      </div>

      {/* Key point */}
      <div className="rounded-xl bg-primary/5 dark:bg-primary/10 border-[0.5px] border-primary/20 px-4 py-4">
        <p className="text-sm font-medium text-foreground leading-relaxed">
          Only mutual interest creates a match — no one-sided rejections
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
              How it works
            </DialogTitle>
            <DialogDescription className="sr-only">
              Learn about our mutual interest approach to dating
            </DialogDescription>
          </DialogHeader>
          <div className="pt-2">{content}</div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className="space-y-2">
          <DrawerTitle className="text-xl font-semibold">
            How it works
          </DrawerTitle>
          <DrawerDescription className="sr-only">
            Learn about our mutual interest approach to dating
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 pb-2">{content}</div>
        <DrawerFooter className="pt-4">
          <DrawerClose asChild>
            <Button className="size-full h-12 rounded-xl transition-all duration-200">
              Got it
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
