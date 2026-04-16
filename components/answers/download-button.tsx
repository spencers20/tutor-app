"use client"

import { useState } from "react"
import { Download, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface DownloadButtonProps {
  title: string
  questions: Array<{
    id: number
    question: string
    answer: string
    aiExplanation: string
  }>
}

export function DownloadButton({ title, questions }: DownloadButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = async () => {
    setIsDownloading(true)
    
    // Generate text content for download
    let content = `${title}\n${"=".repeat(title.length)}\n\n`
    content += `Answer Review - ${questions.length} Questions\n\n`
    content += "-".repeat(50) + "\n\n"
    
    questions.forEach((q, index) => {
      content += `Question ${index + 1}\n`
      content += `${q.question}\n\n`
      content += `Correct Answer:\n${q.answer}\n\n`
      content += `AI Explanation:\n${q.aiExplanation}\n\n`
      content += "-".repeat(50) + "\n\n"
    })

    // Create blob and download
    const blob = new Blob([content], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${title.replace(/\s+/g, "-").toLowerCase()}-answers.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)

    // Simulate slight delay for UX
    setTimeout(() => setIsDownloading(false), 500)
  }

  return (
    <Button
      onClick={handleDownload}
      disabled={isDownloading}
      className="gap-2 rounded-xl"
      size="lg"
    >
      {isDownloading ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Download className="size-4" />
      )}
      {isDownloading ? "Downloading..." : "Download Questions + Answers"}
    </Button>
  )
}
