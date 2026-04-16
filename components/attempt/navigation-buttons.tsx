"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface NavigationButtonsProps {
  currentQuestion: number
  totalQuestions: number
  onPrevious: () => void
  onNext: () => void
}

export function NavigationButtons({
  currentQuestion,
  totalQuestions,
  onPrevious,
  onNext,
}: NavigationButtonsProps) {
  const isFirst = currentQuestion === 1
  const isLast = currentQuestion === totalQuestions

  return (
    <div className="flex items-center justify-between">
      <Button
        onClick={onPrevious}
        disabled={isFirst}
        variant="outline"
        className="gap-2 rounded-xl"
      >
        <ChevronLeft className="size-4" />
        Previous Question
      </Button>

      <span className="text-sm font-medium text-muted-foreground">
        Question {currentQuestion} of {totalQuestions}
      </span>

      <Button
        onClick={onNext}
        disabled={isLast}
        className="gap-2 rounded-xl"
      >
        Next Question
        <ChevronRight className="size-4" />
      </Button>
    </div>
  )
}
