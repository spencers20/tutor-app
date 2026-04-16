"use client"

import { motion, AnimatePresence } from "motion/react"
import { Button } from "@/components/ui/button"
import { Eye, EyeOff, CheckCircle } from "lucide-react"

interface CorrectAnswerRevealProps {
  answer: string
  isVisible: boolean
  onToggle: () => void
}

export function CorrectAnswerReveal({ answer, isVisible, onToggle }: CorrectAnswerRevealProps) {
  return (
    <div className="space-y-3">
      <Button
        onClick={onToggle}
        variant="outline"
        size="sm"
        className="gap-2 rounded-lg border-[oklch(0.8_0.1_145)] text-[oklch(0.45_0.12_145)] hover:bg-[oklch(0.95_0.05_145)]"
      >
        {isVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        {isVisible ? "Hide Answer" : "View Answer"}
      </Button>

      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="rounded-xl bg-[oklch(0.95_0.04_145)] p-4">
              <div className="mb-2 flex items-center gap-2">
                <div className="flex size-6 items-center justify-center rounded-full bg-[oklch(0.85_0.08_145)]">
                  <CheckCircle className="size-3.5 text-[oklch(0.45_0.15_145)]" />
                </div>
                <span className="text-sm font-semibold text-[oklch(0.35_0.1_145)]">Correct Answer</span>
              </div>
              <p className="text-foreground leading-relaxed">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
