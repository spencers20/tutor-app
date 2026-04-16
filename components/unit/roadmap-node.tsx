"use client"

import { motion } from "motion/react"
import { CheckCircle, Lock, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"

interface RoadmapNodeProps {
  id: number
  title: string
  status: "completed" | "current" | "locked"
  position: { x: number; y: number }
  onClick: () => void
  delay: number
}

export function RoadmapNode({
  id,
  title,
  status,
  position,
  onClick,
  delay,
}: RoadmapNodeProps) {
  const statusStyles = {
    completed: "bg-green-500 text-white border-green-500",
    current: "bg-primary text-primary-foreground border-primary shadow-lg",
    locked: "bg-muted text-muted-foreground border-muted",
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.4 }}
      className="absolute"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <button
        onClick={onClick}
        className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-300 hover:scale-110 ${statusStyles[status]}`}
      >
        {status === "completed" && <CheckCircle className="h-6 w-6" />}
        {status === "current" && (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full border-2 border-current opacity-50"
          />
        )}
        {status === "locked" && <Lock className="h-5 w-5" />}
        <span className="text-sm font-semibold">{id}</span>
      </button>
      <div className="mt-2 text-center text-xs font-medium opacity-70">
        {title}
      </div>
    </motion.div>
  )
}
