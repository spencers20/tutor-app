"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { AnswerBlock } from "./answer-block"
import { AIExplanationBlock } from "./ai-explanation-block"

interface QuestionAnswerCardProps {
  questionNumber: number
  question: string
  answer: string
  aiExplanation: string
  index?: number
}

export function QuestionAnswerCard({
  questionNumber,
  question,
  answer,
  aiExplanation,
  index = 0,
}: QuestionAnswerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -2 }}
      className="group"
    >
      <Card className="overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-lg">
        <CardContent className="p-0">
          {/* Question Section */}
          <div className="border-b border-border/50 p-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                {questionNumber}
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Question {questionNumber}
              </span>
            </div>
            <p className="text-base leading-relaxed text-foreground">{question}</p>
          </div>

          {/* Answer and Explanation Section */}
          <div className="space-y-4 p-5">
            <AnswerBlock answer={answer} index={index} />
            <AIExplanationBlock explanation={aiExplanation} index={index} />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
