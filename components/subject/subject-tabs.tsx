"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { cn } from "@/lib/utils"

export type TabValue = "notes" | "practice" | "pastPapers" | "aiGenerated" | "videos" | "studyAi"

interface SubjectTabsProps {
  activeTab: TabValue
  onTabChange: (tab: TabValue) => void
}

const questionSubTabs = [
  { value: "practice" as const, label: "Practice Questions" },
  { value: "pastPapers" as const, label: "Past Papers" },
  { value: "aiGenerated" as const, label: "AI Generated Questions" },
]

export function SubjectTabs({ activeTab, onTabChange }: SubjectTabsProps) {
  const [questionsOpen, setQuestionsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const isQuestionTab = ["practice", "pastPapers", "aiGenerated"].includes(activeTab)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setQuestionsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const getQuestionLabel = () => {
    const tab = questionSubTabs.find((t) => t.value === activeTab)
    return tab?.label || "Questions"
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="relative mb-6 border-b border-border"
    >
      <nav className="-mb-px flex gap-1 pb-px">
        {/* Notes Tab */}
        <button
          onClick={() => onTabChange("notes")}
          className={cn(
            "relative shrink-0 px-4 py-3 text-sm font-medium transition-colors",
            activeTab === "notes"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Notes
          {activeTab === "notes" && (
            <motion.div
              layoutId="activeTab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            />
          )}
        </button>

        {/* Questions Dropdown */}
        <div ref={dropdownRef} className="relative shrink-0">
          <button
            onClick={() => setQuestionsOpen(!questionsOpen)}
            className={cn(
              "relative flex items-center gap-1 px-4 py-3 text-sm font-medium transition-colors",
              isQuestionTab
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {isQuestionTab ? getQuestionLabel() : "Questions"}
            <motion.div
              animate={{ rotate: questionsOpen ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="size-4" />
            </motion.div>
            {isQuestionTab && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
              />
            )}
          </button>

          <AnimatePresence>
            {questionsOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.15 }}
                className="absolute left-0 top-full z-50 mt-1 min-w-48 rounded-xl border border-border bg-card py-1 shadow-lg"
              >
                {questionSubTabs.map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => {
                      onTabChange(tab.value)
                      setQuestionsOpen(false)
                    }}
                    className={cn(
                      "flex w-full items-center px-4 py-2.5 text-left text-sm transition-colors",
                      activeTab === tab.value
                        ? "bg-primary/10 text-primary"
                        : "text-foreground hover:bg-muted"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Videos Tab */}
        <button
          onClick={() => onTabChange("videos")}
          className={cn(
            "relative shrink-0 px-4 py-3 text-sm font-medium transition-colors",
            activeTab === "videos"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Videos
          {activeTab === "videos" && (
            <motion.div
              layoutId="activeTab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            />
          )}
        </button>

        {/* Study with AI Tab */}
        <button
          onClick={() => onTabChange("studyAi")}
          className={cn(
            "relative shrink-0 px-4 py-3 text-sm font-medium transition-colors",
            activeTab === "studyAi"
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Study with AI
          {activeTab === "studyAi" && (
            <motion.div
              layoutId="activeTab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            />
          )}
        </button>
      </nav>
    </motion.div>
  )
}
