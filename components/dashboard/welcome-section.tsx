"use client"

import { motion } from "motion/react"

interface WelcomeSectionProps {
  name: string
  quote: string
}

export function WelcomeSection({ name, quote }: WelcomeSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-8"
    >
      <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        Welcome back, {name} <span className="inline-block animate-[wave_2s_ease-in-out_infinite]">👋</span>
      </h1>
      <p className="mt-2 text-muted-foreground italic">{`"${quote}"`}</p>
    </motion.div>
  )
}
