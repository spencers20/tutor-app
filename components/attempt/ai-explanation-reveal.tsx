"use client"

import { motion, AnimatePresence } from "motion/react"
import { Button } from "@/components/ui/button"
import { Sparkles, ChevronDown, ChevronUp } from "lucide-react"

interface AIExplanationRevealProps {
  explanation: string
  isVisible: boolean
  onToggle: () => void
}

export function AIExplanationReveal({ explanation, isVisible, onToggle }: AIExplanationRevealProps) {
  return (
    <div className="space-y-3">
      <Button
        onClick={onToggle}
        variant="outline"
        size="sm"
        className="gap-2 rounded-lg border-[oklch(0.8_0.08_300)] text-[oklch(0.5_0.15_300)] hover:bg-[oklch(0.95_0.04_300)]"
      >
        <Sparkles className="size-4" />
        AI Explanation
        {isVisible ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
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
            <div className="rounded-xl bg-[oklch(0.95_0.03_300)] p-4">
              <div className="mb-2 flex items-center gap-2">
                <div className="flex size-6 items-center justify-center rounded-full bg-[oklch(0.85_0.06_300)]">
                  <Sparkles className="size-3.5 text-[oklch(0.5_0.15_300)]" />
                </div>
                <span className="text-sm font-semibold text-[oklch(0.4_0.1_300)]">AI Explanation</span>
              </div>
              <p className="text-foreground leading-relaxed">{explanation}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
