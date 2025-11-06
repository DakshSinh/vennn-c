"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface PageHeaderProps {
  /**
   * The title to display in the header
   */
  title: React.ReactNode
  /**
   * Optional subtitle or description
   */
  subtitle?: React.ReactNode
  /**
   * Whether to show the back button
   * @default false
   */
  showBack?: boolean
  /**
   * Custom back handler. If not provided, will use router.back()
   */
  onBack?: () => void
  /**
   * Custom back button label
   * @default "Back"
   */
  backLabel?: string
  /**
   * Whether to show only the back icon without text
   * @default false
   */
  backIconOnly?: boolean
  /**
   * Additional className for the header container
   */
  className?: string
  /**
   * Additional className for the title
   */
  titleClassName?: string
  /**
   * Additional className for the subtitle
   */
  subtitleClassName?: string
  /**
   * Additional content to render on the right side of the header
   */
  actions?: React.ReactNode
  /**
   * Additional content to render below the header
   */
  children?: React.ReactNode
}

export function PageHeader({
  title,
  subtitle,
  showBack = false,
  onBack,
  backLabel = "Back",
  backIconOnly = false,
  className,
  titleClassName,
  subtitleClassName,
  actions,
  children,
}: PageHeaderProps) {
  const router = useRouter()

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      router.back()
    }
  }

  return (
    <header className={cn("w-full", className)}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {showBack && (
            <Button
              variant="ghost"
              size={backIconOnly ? "icon" : "default"}
              onClick={handleBack}
              className="shrink-0"
              aria-label={backLabel}
            >
              <ArrowLeft className="size-4" />
              {!backIconOnly && <span>{backLabel}</span>}
            </Button>
          )}

          <div className="min-w-0 flex-1">
            <h1
              className={cn(
                "text-2xl font-semibold tracking-tight text-foreground truncate",
                titleClassName
              )}
            >
              {title}
            </h1>
            {subtitle && (
              <p
                className={cn(
                  "text-sm text-muted-foreground mt-1",
                  subtitleClassName
                )}
              >
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {actions && <div className="shrink-0">{actions}</div>}
      </div>

      {children && <div className="mt-4">{children}</div>}
    </header>
  )
}
