"use client"

import Link from "next/link"
import { HelpCircle, Download, Eye, Play } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TagBadge } from "./tag-badge"

interface QuestionCardProps {
  title: string
  topic?: string
  tags: string[]
  questionCount?: number
  index?: number
  variant?: "practice" | "pastPaper" | "aiGenerated"
  attemptHref?: string
  answersHref?:string
  onAttempt?: () => void
  onViewAnswers?: () => void
  onDownload?: () => void
}

const iconColors = {
  practice: "bg-[oklch(0.95_0.08_250)] text-[oklch(0.55_0.18_250)]",
  pastPaper: "bg-[oklch(0.95_0.08_35)] text-[oklch(0.55_0.18_35)]",
  aiGenerated: "bg-[oklch(0.95_0.08_300)] text-[oklch(0.55_0.18_300)]",
}

export function QuestionCard({
  title,
  topic,
  tags,
  questionCount,
  index = 0,
  variant = "practice",
  attemptHref,
  answersHref,
  onAttempt,
  onViewAnswers,
  onDownload,
}: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
    >
      <Card className="group border-border/50 bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex gap-4">
            <div
              className={`flex size-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${iconColors[variant]}`}
            >
              <HelpCircle className="size-6" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
              {topic && (
                <p className="mt-1 text-sm text-muted-foreground">Topic: {topic}</p>
              )}
              {questionCount && (
                <p className="mt-1 text-sm text-muted-foreground">{questionCount} Questions</p>
              )}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tags??[].map((tag) => (
                  <TagBadge key={tag} label={tag} />
                ))}
              </div>
              <div className="mt-4 flex flex-row gap-2">
                {attemptHref ? (
                  <Button size="sm" asChild className="h-8 gap-1.5 rounded-lg">
                    <Link href={attemptHref}>
                      <Play className="size-3.5" />
                      Attempt
                    </Link>
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={onAttempt}
                    className="h-8 gap-1.5 rounded-lg"
                  >
                    <Play className="size-3.5" />
                    Attempt
                  </Button>
                )}
                {
                  answersHref?(
                <Button
                  size="sm"
                  variant="outline"
                  onClick={onViewAnswers}
                  className="h-8 gap-1.5 rounded-lg"
                >
                  <Link href={answersHref} className="flex gap-1.5 items-center">
                  <Eye className="size-3.5" />
                  Answers
                  </Link>
                </Button>

                  ):(
                    <Button
                  size="sm"
                  variant="outline"
                  onClick={onViewAnswers}
                  className="h-8 gap-1.5 rounded-lg"
                >
              
                  <Eye className="size-3.5" />
                  Answers
                 
                </Button>
                  )

                }
                <Button
                  size="sm"
                  variant="outline"
                  onClick={onDownload}
                  className="h-8 gap-1.5 rounded-lg"
                >
                  <Download className="size-3.5" />
                  Download
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
