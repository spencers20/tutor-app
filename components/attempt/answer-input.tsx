"use client"

import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Save } from "lucide-react"

interface AnswerInputProps {
  value: string
  onChange: (value: string) => void
  onSave: () => void
  disabled?: boolean
}

export function AnswerInput({ value, onChange, onSave, disabled }: AnswerInputProps) {
  return (
    <div className="space-y-3">
      <Textarea
        placeholder="Write your answer here..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="min-h-32 resize-none rounded-xl border-border bg-card text-base leading-relaxed focus:border-primary focus:ring-primary"
      />
      <Button
        onClick={onSave}
        disabled={!value.trim() || disabled}
        size="sm"
        className="gap-2 rounded-lg"
      >
        <Save className="size-4" />
        Save Answer
      </Button>
    </div>
  )
}
