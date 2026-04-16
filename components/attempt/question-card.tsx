"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { AnswerInput } from "./answer-input"
import { StudentAnswerDisplay } from "./student-answer-display"
import { CorrectAnswerReveal } from "./correct-answer-reveal"
import { AIExplanationReveal } from "./ai-explanation-reveal"
import type { Question } from "@/lib/questions-data"

interface AttemptQuestionCardProps {
  question: Question
  questionNumber: number
  savedAnswer: string
  onSaveAnswer: (answer: string) => void
}

export function AttemptQuestionCard({
  question,
  questionNumber,
  savedAnswer,
  onSaveAnswer,
}: AttemptQuestionCardProps) {
  const [inputValue, setInputValue] = useState(savedAnswer)
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false)
  const [showAIExplanation, setShowAIExplanation] = useState(false)

  const handleSave = () => {
    onSaveAnswer(inputValue)
  }

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="overflow-hidden border-border/50 bg-card shadow-sm transition-shadow duration-300 hover:shadow-md">
        <CardContent className="p-6">
          {/* Question Header */}
          <div className="mb-6">
            <div className="mb-2 inline-flex items-center rounded-lg bg-primary/10 px-3 py-1">
              <span className="text-sm font-semibold text-primary">
                Question {questionNumber}
              </span>
            </div>
            <h3 className="text-lg font-medium leading-relaxed text-foreground">
              {question.question}
            </h3>
          </div>

          {/* Answer Section */}
          <div className="space-y-4">
            {!savedAnswer ? (
              <AnswerInput
                value={inputValue}
                onChange={setInputValue}
                onSave={handleSave}
              />
            ) : (
              <>
                <StudentAnswerDisplay answer={savedAnswer} />
                
                {/* Edit Answer */}
                <div className="border-t border-border pt-4">
                  <p className="mb-2 text-sm text-muted-foreground">Want to change your answer?</p>
                  <AnswerInput
                    value={inputValue}
                    onChange={setInputValue}
                    onSave={handleSave}
                  />
                </div>
              </>
            )}
          </div>

          {/* Reveal Sections */}
          <div className="mt-6 space-y-4 border-t border-border pt-6">
            <CorrectAnswerReveal
              answer={question.answer}
              isVisible={showCorrectAnswer}
              onToggle={() => setShowCorrectAnswer(!showCorrectAnswer)}
            />

            <AIExplanationReveal
              explanation={question.explanation??question.aiExplanation}
              isVisible={showAIExplanation}
              onToggle={() => setShowAIExplanation(!showAIExplanation)}
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  ) 
}
