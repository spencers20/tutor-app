"use client"

import { useState, use, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Document, Page, pdfjs } from "react-pdf"
import { motion } from "motion/react"
import "react-pdf/dist/Page/AnnotationLayer.css"
import "react-pdf/dist/Page/TextLayer.css"
import {
  ArrowLeft,
  Download,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Loader2,
  FileWarning,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`

// Notes data mapping
const notesData: Record<
  string,
  { title: string; pdfUrl: string; subject: string; subjectSlug: string }
> = {
  "photosynthesis-notes": {
    title: "Photosynthesis Notes",
    pdfUrl:
      "https://3pum5qwjd8qrcfrj.public.blob.vercel-storage.com/DBMS.pdf",
    subject: "Biology",
    subjectSlug: "biology",
  },
  "cell-structure-notes": {
    title: "Cell Structure Notes",
    pdfUrl:
      "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
    subject: "Biology",
    subjectSlug: "biology",
  },
  "dna-genetics-notes": {
    title: "DNA and Genetics Notes",
    pdfUrl:
      "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
    subject: "Biology",
    subjectSlug: "biology",
  },
  "algebra-fundamentals": {
    title: "Algebra Fundamentals",
    pdfUrl:
      "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
    subject: "Mathematics",
    subjectSlug: "mathematics",
  },
  "geometry-basics": {
    title: "Geometry Basics",
    pdfUrl:
      "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
    subject: "Mathematics",
    subjectSlug: "mathematics",
  },
  "trigonometry-notes": {
    title: "Trigonometry Notes",
    pdfUrl:
      "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
    subject: "Mathematics",
    subjectSlug: "mathematics",
  },
  "grammar-essentials": {
    title: "Grammar Essentials",
    pdfUrl:
      "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
    subject: "English",
    subjectSlug: "english",
  },
  "essay-writing-guide": {
    title: "Essay Writing Guide",
    pdfUrl:
      "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
    subject: "English",
    subjectSlug: "english",
  },
  "literature-analysis": {
    title: "Literature Analysis",
    pdfUrl:
      "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
    subject: "English",
    subjectSlug: "english",
  },
  "physical-geography": {
    title: "Physical Geography",
    pdfUrl:
      "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
    subject: "Geography",
    subjectSlug: "geography",
  },
  "human-geography": {
    title: "Human Geography",
    pdfUrl:
      "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
    subject: "Geography",
    subjectSlug: "geography",
  },
  "map-reading-skills": {
    title: "Map Reading Skills",
    pdfUrl:
      "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
    subject: "Geography",
    subjectSlug: "geography",
  },
}

export default function PDFViewerPage({
  params,
}: {
  params: Promise<{ noteId: string }>
}) {
  useEffect(()=>{
    console.log("firing...")
  })
  const { noteId } = use(params)
  const router = useRouter()
  const [numPages, setNumPages] = useState<number>(0)
  const [pageNumber, setPageNumber] = useState<number>(1)
  const [scale, setScale] = useState<number>(1.0)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<boolean>(false)
  console.log('noteId...',noteId)

  const note = notesData[noteId]
  const pdfurl=localStorage.getItem(`${noteId}_pdfurl`)
  const notestitle=localStorage.getItem(`${noteId}_pdftitle`)

  const onDocumentLoadSuccess = useCallback(
    ({ numPages }: { numPages: number }) => {
      setNumPages(numPages)
      setLoading(false)
    },
    []
  )

  


  const onDocumentLoadError = useCallback(() => {
    setError(true)
    setLoading(false)
  }, [])

  const goToPrevPage = () => {
    setPageNumber((prev) => Math.max(prev - 1, 1))
  }

  const goToNextPage = () => {
    setPageNumber((prev) => Math.min(prev + 1, numPages))
  }

  const zoomIn = () => {
    setScale((prev) => Math.min(prev + 0.2, 2.5))
  }

  const zoomOut = () => {
    setScale((prev) => Math.max(prev - 0.2, 0.5))
  }

  const handleDownload = async () => {
    if (!noteId) return
    try {
      const response = await fetch(pdfurl??note.pdfUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `${notestitle??note.title}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error("Download failed:", err)
    }
  }
  const unit_id=localStorage.getItem(`${noteId}_unitid`)

  const handleBack = () => {
    const backurl=pdfurl?`/subjects/${unit_id}/resources`:`/subjects/${note.subjectSlug}`
    if (noteId) {
      router.push(backurl)
    } else {
      router.back()
    }
  }

  if (!noteId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <FileWarning className="mx-auto size-16 text-muted-foreground" />
          <h1 className="mt-4 text-2xl font-semibold text-foreground">
            Note Not Found
          </h1>
          <p className="mt-2 text-muted-foreground">
            The requested note could not be found.
          </p>
          <Button onClick={() => router.push("/")} className="mt-6 rounded-xl">
            Go Home
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-sm"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              className="gap-2 rounded-xl text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              <span className="hidden sm:inline">Back to {note?.subject??'resources'}</span>
              <span className="sm:hidden">Back</span>
            </Button>
          </div>

          <h1 className="absolute left-1/2 max-w-[200px] -translate-x-1/2 truncate text-base font-semibold text-foreground sm:max-w-none md:text-lg">
            {notestitle??note.title}
          </h1>

          <Button
            onClick={handleDownload}
            size="sm"
            className="gap-2 rounded-xl"
          >
            <Download className="size-4" />
            <span className="hidden sm:inline">Download PDF</span>
          </Button>
        </div>
      </motion.header>

      {/* Controls Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="sticky top-16 z-30 border-b border-border bg-muted/50 backdrop-blur-sm"
      >
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-center gap-2 px-4 md:gap-4 md:px-6">
          {/* Zoom Controls */}
          <div className="flex items-center gap-1 rounded-xl bg-card p-1 shadow-sm">
            <Button
              variant="ghost"
              size="icon"
              onClick={zoomOut}
              disabled={scale <= 0.5}
              className="size-8 rounded-lg"
            >
              <ZoomOut className="size-4" />
            </Button>
            <span className="min-w-[60px] text-center text-sm font-medium text-foreground">
              {Math.round(scale * 100)}%
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={zoomIn}
              disabled={scale >= 2.5}
              className="size-8 rounded-lg"
            >
              <ZoomIn className="size-4" />
            </Button>
          </div>

          {/* Page Navigation */}
          <div className="flex items-center gap-1 rounded-xl bg-card p-1 shadow-sm">
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrevPage}
              disabled={pageNumber <= 1}
              className="size-8 rounded-lg"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <span className="min-w-[80px] text-center text-sm font-medium text-foreground">
              Page {pageNumber} of {numPages || "..."}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={goToNextPage}
              disabled={pageNumber >= numPages}
              className="size-8 rounded-lg"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* PDF Viewer */}
      <main className="flex flex-1 justify-center overflow-auto bg-muted/30 p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="relative"
        >
          {loading && (
            <div className="flex h-[600px] w-full items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <Loader2 className="size-10 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground">
                  Loading document...
                </p>
              </div>
            </div>
          )}

          {error && (
            <div className="flex h-[600px] w-full items-center justify-center">
              <div className="flex flex-col items-center gap-3 text-center">
                <FileWarning className="size-12 text-destructive" />
                <p className="text-lg font-medium text-foreground">
                  Failed to load PDF
                </p>
                <p className="text-sm text-muted-foreground">
                  Please try again or download the file directly.
                </p>
                <Button
                  onClick={handleDownload}
                  className="mt-2 gap-2 rounded-xl"
                >
                  <Download className="size-4" />
                  Download PDF
                </Button>
              </div>
            </div>
          )}

          <Document
            file={pdfurl??note.pdfUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={null}
            error={null}
            className={cn(loading || error ? "hidden" : "block")}
          >
            <Page
              pageNumber={pageNumber}
              scale={scale}
              className="rounded-xl shadow-xl"
              renderTextLayer={true}
              renderAnnotationLayer={true}
            />
          </Document>
        </motion.div>
      </main>
    </div>
  )
}
