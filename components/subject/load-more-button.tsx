"use client"

import { ChevronDown } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"

interface LoadMoreButtonProps {
  onClick: () => void
  loading?: boolean
}

export function LoadMoreButton({ onClick, loading = false }: LoadMoreButtonProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="flex justify-center py-6"
    >
      <Button
        variant="outline"
        onClick={onClick}
        disabled={loading}
        className="gap-2 rounded-xl px-6"
      >
        {loading ? (
          <div className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : (
          <ChevronDown className="size-4" />
        )}
        Load More
      </Button>
    </motion.div>
  )
}
