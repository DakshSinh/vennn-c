"use client"

import * as React from "react"
import { Button, type ButtonProps } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface PageFooterProps {
  /**
   * Primary action button configuration
   */
  action?: {
    /**
     * Button label
     */
    label: React.ReactNode
    /**
     * Click handler
     */
    onClick: () => void
    /**
     * Whether the button is disabled
     * @default false
     */
    disabled?: boolean
    /**
     * Whether to show a loading state
     * @default false
     */
    loading?: boolean
    /**
     * Button variant
     * @default "default"
     */
    variant?: ButtonProps["variant"]
    /**
     * Button size
     * @default "default"
     */
    size?: ButtonProps["size"]
    /**
     * Icon to show before the label
     */
    icon?: React.ReactNode
    /**
     * Additional className for the button
     */
    className?: string
  }
  /**
   * Secondary actions to render (e.g., cancel button, additional links)
   */
  secondaryActions?: React.ReactNode
  /**
   * Additional content to render before the action buttons
   */
  children?: React.ReactNode
  /**
   * Additional className for the footer container
   */
  className?: string
  /**
   * Whether to make the footer sticky at the bottom
   * @default false
   */
  sticky?: boolean
  /**
   * Whether to show a top border
   * @default true
   */
  showBorder?: boolean
}

export function PageFooter({
  action,
  secondaryActions,
  children,
  className,
  sticky = false,
  showBorder = true,
}: PageFooterProps) {
  return (
    <footer
      className={cn(
        "w-full bg-background",
        showBorder && "border-t border-border",
        sticky && "sticky bottom-0 z-10",
        className
      )}
    >
      <div className="container max-w-4xl mx-auto px-4 py-4">
        {children && <div className="mb-4">{children}</div>}

        <div className="flex items-center justify-between gap-4 flex-wrap">
          {secondaryActions && (
            <div className="flex items-center gap-2">{secondaryActions}</div>
          )}

          {action && (
            <div className={cn("flex-1", !secondaryActions && "ml-auto")}>
              <Button
                onClick={action.onClick}
                disabled={action.disabled || action.loading}
                variant={action.variant || "default"}
                size={action.size || "default"}
                className={cn("min-w-32", action.className)}
              >
                {action.loading && (
                  <span className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                )}
                {!action.loading && action.icon && action.icon}
                {action.label}
              </Button>
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}
