"use client"

import { motion } from "motion/react"

interface SubjectsHeaderProps {
  onSearchChange: (query: string) => void
  searchQuery: string
}

export function SubjectsHeader({ onSearchChange, searchQuery }: SubjectsHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mb-8"
    >
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">Subjects</h1>
        <p className="text-muted-foreground">Manage and explore all subjects and their learning resources</p>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <svg
          className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="search"
          placeholder="Search subjects by name..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-10 w-full rounded-lg border border-input bg-secondary pl-10 pr-4 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />
      </div>
    </motion.div>
  )
}
