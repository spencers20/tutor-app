"use client"

import { motion } from "motion/react"
import { User } from "lucide-react"

interface StudentAnswerDisplayProps {
  answer: string
}

export function StudentAnswerDisplay({ answer }: StudentAnswerDisplayProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl bg-[oklch(0.95_0.03_220)] p-4"
    >
      <div className="mb-2 flex items-center gap-2">
        <div className="flex size-6 items-center justify-center rounded-full bg-[oklch(0.85_0.05_220)]">
          <User className="size-3.5 text-[oklch(0.45_0.1_220)]" />
        </div>
        <span className="text-sm font-semibold text-[oklch(0.35_0.08_220)]">Your Answer</span>
      </div>
      <p className="text-foreground leading-relaxed">{answer}</p>
    </motion.div>
  )
}
