"use client"

import Link from "next/link"
import { FileText, Download } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TagBadge } from "./tag-badge"

interface ResourceCardProps {
  title: string
  description: string
  tags: string[]
  index?: number
  viewHref?: string
  pdfUrl?: string
  onView?: () => void
  onDownload?: () => void
}

export function ResourceCard({
  title,
  description,
  tags,
  index = 0,
  viewHref,
  pdfUrl,
  onView,
  onDownload,
}: ResourceCardProps) {

  console.log("viewing href...", pdfUrl)
  const handleDownload = async () => {
    if (pdfUrl) {
      console.log('pdf url....',pdfUrl)
      try {
        const response = await fetch(pdfUrl)
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.href = url
        link.download = `${title}.pdf`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        window.URL.revokeObjectURL(url)
      } catch (err) {
        console.error("Download failed:", err)
      }
    } else if (onDownload) {
      onDownload()
    }
  }

  // pdfUrl?localStorage.setItem("pdfurl",pdfUrl):null
  // title?localStorage.setItem("pdftitle",title):null
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
    >
      <Card className="group border-border/50 bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-md">
        <CardContent className="p-5">
          <div className="flex gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
              <FileText className="size-6" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-base font-semibold text-foreground">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tags??[].map((tag) => (
                  <TagBadge key={tag} label={tag} />
                ))} 
              </div>
              <div className="mt-4 flex flex-row gap-2">
                {viewHref ? (
                  <Button size="sm" asChild className="h-8 rounded-lg">
                    <Link href={viewHref}>View Notes</Link>
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={onView}
                    className="h-8 rounded-lg"
                  >
                    View Notes
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleDownload}
                  className="h-8 gap-1.5 rounded-lg"
                >
                  <Download className="size-3.5" />
                  Download PDF
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
