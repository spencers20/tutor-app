"use client"

import { motion } from "motion/react"
import { CheckCircle } from "lucide-react"

interface AnswerBlockProps {
  answer: string
  index?: number
}

export function AnswerBlock({ answer, index = 0 }: AnswerBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 + 0.1 }}
      className="rounded-xl bg-[oklch(0.96_0.04_145)] p-4"
    >
      <div className="mb-2 flex items-center gap-2">
        <CheckCircle className="size-4 text-[oklch(0.55_0.18_145)]" />
        <span className="text-sm font-semibold text-[oklch(0.4_0.1_145)]">Correct Answer</span>
      </div>
      <p className="text-sm leading-relaxed text-[oklch(0.35_0.05_145)]">{answer}</p>
    </motion.div>
  )
}
