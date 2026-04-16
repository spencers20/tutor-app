"use client"

import { useState } from "react"
import { Sparkles, X } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface GenerateQuestionModalProps {
  isOpen: boolean
  onClose: () => void
  onGenerate: (data: { topic: string; count: number; difficulty: string }) => void
}

export function GenerateQuestionModal({
  isOpen,
  onClose,
  onGenerate,
}: GenerateQuestionModalProps) {
  const [topic, setTopic] = useState("")
  const [count, setCount] = useState("10")
  const [difficulty, setDifficulty] = useState("medium")

  const handleGenerate = () => {
    onGenerate({
      topic,
      count: parseInt(count),
      difficulty,
    })
    onClose()
    setTopic("")
    setCount("10")
    setDifficulty("medium")
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Sparkles className="size-5" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">Generate Questions</h2>
              </div>
              <button
                onClick={onClose}
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Topic
                </label>
                <Input
                  placeholder="e.g., Photosynthesis"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="h-10 rounded-xl"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Number of Questions
                </label>
                <Select value={count} onValueChange={setCount}>
                  <SelectTrigger className="h-10 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 Questions</SelectItem>
                    <SelectItem value="10">10 Questions</SelectItem>
                    <SelectItem value="15">15 Questions</SelectItem>
                    <SelectItem value="20">20 Questions</SelectItem>
                    <SelectItem value="25">25 Questions</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Difficulty
                </label>
                <Select value={difficulty} onValueChange={setDifficulty}>
                  <SelectTrigger className="h-10 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="flex-1 rounded-xl"
              >
                Cancel
              </Button>
              <Button
                onClick={handleGenerate}
                disabled={!topic.trim()}
                className="flex-1 gap-2 rounded-xl"
              >
                <Sparkles className="size-4" />
                Generate
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
