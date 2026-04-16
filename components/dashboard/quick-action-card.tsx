"use client"

import type { LucideIcon } from "lucide-react"
import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface QuickActionCardProps {
  label: string
  icon: LucideIcon
  color: "notes" | "practice" | "tutor" | "generate"
  description?: string
  index?: number
}

const colorVariants = {
  notes: "hover:border-[oklch(0.65_0.15_180)] hover:shadow-[0_8px_30px_oklch(0.65_0.15_180_/_0.15)]",
  practice: "hover:border-[oklch(0.7_0.15_145)] hover:shadow-[0_8px_30px_oklch(0.7_0.15_145_/_0.15)]",
  tutor: "hover:border-[oklch(0.6_0.18_300)] hover:shadow-[0_8px_30px_oklch(0.6_0.18_300_/_0.15)]",
  generate: "hover:border-[oklch(0.7_0.15_35)] hover:shadow-[0_8px_30px_oklch(0.7_0.15_35_/_0.15)]",
}

const iconColorVariants = {
  notes: "bg-[oklch(0.95_0.03_180)] text-[oklch(0.55_0.15_180)]",
  practice: "bg-[oklch(0.95_0.03_145)] text-[oklch(0.55_0.15_145)]",
  tutor: "bg-[oklch(0.95_0.03_300)] text-[oklch(0.5_0.18_300)]",
  generate: "bg-[oklch(0.95_0.03_35)] text-[oklch(0.55_0.15_35)]",
}

export function QuickActionCard({
  label,
  icon: Icon,
  color,
  description,
  index = 0,
}: QuickActionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 + index * 0.1, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group cursor-pointer"
    >
      <Card
        className={cn(
          "border border-border bg-card transition-all duration-300",
          colorVariants[color]
        )}
      >
        <CardContent className="p-5">
          <div
            className={cn(
              "flex size-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
              iconColorVariants[color]
            )}
          >
            <Icon className="size-5" />
          </div>
          <h3 className="mt-4 text-base font-semibold text-card-foreground">{label}</h3>
          {description && (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
