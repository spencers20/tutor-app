"use client"

import { Search } from "lucide-react"
import { motion } from "motion/react"
import { Input } from "@/components/ui/input"

interface SubjectHeaderProps {
  subjectName: string
  searchPlaceholder?: string
  onSearch?: (query: string) => void
}

export function SubjectHeader({
  subjectName,
  searchPlaceholder = "Search resources, titles, or tags...",
  onSearch,
}: SubjectHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mb-8"
    >
      <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        {subjectName}
      </h1>
      <div className="relative mt-6">
        <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder={searchPlaceholder}
          onChange={(e) => onSearch?.(e.target.value)}
          className="h-12 w-full rounded-xl border-border bg-card pl-12 text-base placeholder:text-muted-foreground focus-visible:ring-primary md:text-sm"
        />
      </div>
    </motion.div>
  )
}
