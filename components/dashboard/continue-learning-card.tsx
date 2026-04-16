"use client"

import { ArrowRight, PlayCircle } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface ContinueLearningCardProps {
  subject: string
  topic: string
  progress?: number
}

export function ContinueLearningCard({ subject, topic, progress = 65 }: ContinueLearningCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
      className="mb-8"
    >
      <Card className="group overflow-hidden border-border bg-card transition-all duration-300 hover:shadow-lg">
        <CardContent className="p-0">
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                <PlayCircle className="size-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Continue Learning</p>
                <h3 className="mt-1 text-lg font-semibold text-card-foreground">
                  {subject} — {topic}
                </h3>
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-2 w-32 overflow-hidden rounded-full bg-secondary">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">{progress}%</span>
                </div>
              </div>
            </div>
            <Button className="group/btn gap-2 rounded-xl bg-primary px-6 text-primary-foreground transition-all hover:bg-primary/90 hover:gap-3">
              Continue
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-0.5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
