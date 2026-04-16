"use client"

import type { LucideIcon } from "lucide-react"
import Link from "next/link"
import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface SubjectCardProps {
  name: string
  icon: LucideIcon
  color: "math" | "english" | "biology" | "geography"
  resourceCount?: number
  index?: number
  href?: string
}

const colorVariants = {
  math: "bg-[oklch(0.95_0.05_250)] text-[oklch(0.5_0.2_250)] hover:bg-[oklch(0.92_0.08_250)]",
  english: "bg-[oklch(0.95_0.05_145)] text-[oklch(0.5_0.2_145)] hover:bg-[oklch(0.92_0.08_145)]",
  biology: "bg-[oklch(0.95_0.05_145)] text-[oklch(0.5_0.2_145)] hover:bg-[oklch(0.92_0.08_145)]",
  geography: "bg-[oklch(0.95_0.05_300)] text-[oklch(0.5_0.18_300)] hover:bg-[oklch(0.92_0.08_300)]",
}

const iconColorVariants = {
  math: "bg-[oklch(0.6_0.2_250)] text-white",
  english: "bg-[oklch(0.65_0.2_145)] text-white",
  biology: "bg-[oklch(0.55_0.18_145)] text-white",
  geography: "bg-[oklch(0.6_0.18_300)] text-white",
}

export function SubjectCard({ name, icon: Icon, color,resourceCount, index = 0, href }: SubjectCardProps) {
  const CardWrapper = href ? Link : ("div" as const)
  const wrapperProps = href ? { href } : {}

  const cardcontent=(
     <Card
          className={cn(
            "border-0 transition-all duration-300 hover:shadow-lg",
            colorVariants[color]
          )}
        >
          <CardContent className="p-5">
            <div className="flex items-start justify-between">
              <div
                className={cn(
                  "flex size-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110",
                  iconColorVariants[color]
                )}
              >
                <Icon className="size-5" />
              </div>
            </div>
            <h3 className="mt-4 text-lg font-semibold">{name}</h3>
            <p className="mt-1 text-sm opacity-70"> {resourceCount}+ resources</p>
          </CardContent>
        </Card>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 + index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="group cursor-pointer"
    >
     {
      href?(
        <Link href={href}>{cardcontent}</Link>
      ):(
        <div>{cardcontent}</div>
      )
     }
    </motion.div>
  )
}
