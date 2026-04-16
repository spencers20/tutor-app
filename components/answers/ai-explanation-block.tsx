"use client"

import { motion } from "motion/react"
import { Sparkles } from "lucide-react"

interface AIExplanationBlockProps {
  explanation: string
  index?: number
}

export function AIExplanationBlock({ explanation, index = 0 }: AIExplanationBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 + 0.15 }}
      className="rounded-xl bg-[oklch(0.96_0.04_300)] p-4"
    >
      <div className="mb-2 flex items-center gap-2">
        <Sparkles className="size-4 text-[oklch(0.55_0.18_300)]" />
        <span className="text-sm font-semibold text-[oklch(0.4_0.1_300)]">AI Explanation</span>
      </div>
      <p className="text-sm leading-relaxed text-[oklch(0.35_0.05_300)]">{explanation}</p>
    </motion.div>
  )
}
