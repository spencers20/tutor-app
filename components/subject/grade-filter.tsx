"use client"

import { motion } from "motion/react"
import { Button } from "@/components/ui/button"

interface GradeFilterProps {
  selectedGrade: string
  onGradeChange: (grade: string) => void
}

const grades = [
  { id: "all", label: "All Grades" },
  { id: "grade-5", label: "Grade 5" },
  { id: "grade-6", label: "Grade 6" },
  { id: "grade-7", label: "Grade 7" },
  { id: "grade-8", label: "Grade 8" },
  { id: "grade-9", label: "Grade 9" },
]

export function GradeFilter({ selectedGrade, onGradeChange }: GradeFilterProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
      className="mb-8 flex items-center gap-2 flex-wrap"
    >
      <span className="text-sm font-medium text-foreground">Filter by Grade:</span>
      <div className="flex gap-2 flex-wrap">
        {grades.map((grade) => (
          <Button
            key={grade.id}
            onClick={() => onGradeChange(grade.id)}
            variant={selectedGrade === grade.id ? "default" : "outline"}
            size="sm"
            className="rounded-lg"
          >
            {grade.label}
          </Button>
        ))}
      </div>
    </motion.div>
  )
}
