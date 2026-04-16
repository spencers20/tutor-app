"use client"

import { useState, use } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { motion } from "motion/react"
import { Header } from "@/components/dashboard/header"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { QuestionAnswerCard, DownloadButton } from "@/components/answers"
import { questionsData } from "@/lib/questions-data"

// Map question set IDs to their subjects for display
const subjectMap: Record<string, { name: string; color: string }> = {
  biology: { name: "Biology", color: "bg-[oklch(0.95_0.05_145)] text-[oklch(0.5_0.2_145)]" },
  mathematics: { name: "Mathematics", color: "bg-[oklch(0.95_0.05_250)] text-[oklch(0.5_0.2_250)]" },
  english: { name: "English", color: "bg-[oklch(0.95_0.05_145)] text-[oklch(0.5_0.2_145)]" },
  geography: { name: "Geography", color: "bg-[oklch(0.95_0.05_300)] text-[oklch(0.5_0.18_300)]" },
}

export default function AnswersPage({ params }: { params: Promise<{ questionSetId: string }> }) {
  const { questionSetId } = use(params)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Get the question set data
  const questionSet = questionsData[questionSetId]

  if (!questionSet) {
    notFound()
  }

  const subjectInfo = subjectMap[questionSet.subject] || { name: questionSet.subject, color: "bg-muted text-muted-foreground" }

  

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar mobileOpen={mobileMenuOpen} onMobileClose={() => setMobileMenuOpen(false)} />

      <div className="flex flex-1 flex-col">
        <Header onMenuClick={() => setMobileMenuOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-4xl px-4 py-8 md:px-6 lg:px-8">
            {/* Back Navigation */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="mb-6 gap-2 text-muted-foreground hover:text-foreground"
              >
                <Link href={`/subjects/${questionSet.subject}`}>
                  <ArrowLeft className="size-4" />
                  Back to {subjectInfo.name}
                </Link>
              </Button>
            </motion.div>

            {/* Page Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                    {questionSet.title}
                  </h1>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <Badge className={`rounded-lg px-3 py-1 font-medium ${subjectInfo.color}`}>
                      {subjectInfo.name}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      Answer Review
                    </span>
                  </div>
                </div>

                {/* Download Button */}
                <DownloadButton
                  title={questionSet.title}
                  questions={questionSet.questions}
                />
              </div>
            </motion.div>

            {/* Summary Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mb-8 rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Questions</p>
                  <p className="text-2xl font-bold text-foreground">{questionSet.questions.length}</p>
                </div>
                <Button asChild className="gap-2 rounded-xl">
                  <Link href={`/questions/attempt/${questionSetId}`}>
                    Practice Again
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Questions List */}
            <div className="space-y-6">
              {questionSet.questions.map((question, index) => (
                <QuestionAnswerCard
                  key={question.id}
                  questionNumber={question.id}
                  question={question.question}
                  answer={question.answer}
                  aiExplanation={question.aiExplanation}
                  index={index}
                />
              ))}
            </div>

            {/* Bottom Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-10 flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-6 sm:flex-row sm:justify-between"
            >
              <p className="text-center text-sm text-muted-foreground sm:text-left">
                Finished reviewing? Practice the questions again or download for offline study.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" asChild className="rounded-xl">
                  <Link href={`/subjects/${questionSet.subject}`}>
                    Back to Subject
                  </Link>
                </Button>
                <Button asChild className="rounded-xl">
                  <Link href={`/questions/attempt/${questionSetId}`}>
                    Practice Again
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
