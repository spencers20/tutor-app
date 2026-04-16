"use client"

import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface AllSubjectsCardProps {
  id:string
  name: string
  description: string
  icon: LucideIcon
  level: string
  what_to_learn:string[]|null
  prereqs:string[]|null
  // resources: number
  // href: string
  // color: "math" | "english" | "biology" | "geography"
  index?: number
}

const colorVariants = {
  math: "bg-[oklch(0.95_0.05_250)]",
  english: "bg-[oklch(0.95_0.05_145)]",
  biology: "bg-[oklch(0.95_0.05_145)]",
  geography: "bg-[oklch(0.95_0.05_300)]",
}

const iconColorVariants = {
  math: "bg-[oklch(0.6_0.2_250)] text-white",
  english: "bg-[oklch(0.65_0.2_145)] text-white",
  biology: "bg-[oklch(0.55_0.18_145)] text-white",
  geography: "bg-[oklch(0.6_0.18_300)] text-white",
}

export function AllSubjectsCard({

  id,
  name,
  description,
  icon: Icon,
  level,
  what_to_learn,
  prereqs,
  // resources,
  // href,
  // color,
  index = 0,
}: AllSubjectsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 + index * 0.05, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="group h-full"
    >
      <Card className={`border border-border transition-all duration-300  hover:border-primary hover:shadow-lg h-full flex flex-col`}>
        <CardContent className="p-6 flex flex-col h-full">
          {/* Icon */}
          <div className={`flex size-12 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110  mb-4`}>
            <Icon className="size-6" />
          </div>

          {/* Title & Description */}
          <div className="flex-1 mb-4">
            <h3 className="text-lg font-semibold text-foreground mb-1">{name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
          </div>

          {/* Divider */}
          <div className="h-px bg-border my-4" />

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Eligible for</p>
              <p className="text-sm font-semibold text-foreground mt-1">{level}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Resources</p>
              <p className="text-sm font-semibold text-foreground mt-1">{20}</p>
            </div>
          </div>

          {/* Action Button */}
          <Button asChild className="w-full h-10 rounded-lg">
            <Link href={{
              pathname:`/subjects/${id}`,
              query:{
                name,
                description,
                what_to_learn,
                prereqs,
              }
            }}>View Subject</Link>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
