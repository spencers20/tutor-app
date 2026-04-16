"use client"

import { cn } from "@/lib/utils"

interface TagBadgeProps {
  label: string
  variant?: "default" | "primary" | "secondary" | "success" | "warning"
}

const variantStyles = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary text-secondary-foreground",
  success: "bg-[oklch(0.95_0.05_145)] text-[oklch(0.5_0.15_145)]",
  warning: "bg-[oklch(0.95_0.08_85)] text-[oklch(0.5_0.15_85)]",
}

export function TagBadge({ label, variant = "default" }: TagBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium transition-colors",
        variantStyles[variant]
      )}
    >
      {label}
    </span>
  )
}
