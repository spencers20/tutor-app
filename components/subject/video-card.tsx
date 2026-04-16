"use client"

import { Play } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TagBadge } from "./tag-badge"

interface VideoCardProps {
  title: string
  description: string
  tags: string[]
  thumbnailUrl?: string
  index?: number
  onWatch?: () => void
}

export function VideoCard({
  title,
  description,
  tags,
  thumbnailUrl,
  index = 0,
  onWatch,
}: VideoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
    >
      <Card className="group overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-lg">
        <div className="relative aspect-video bg-muted">
          {thumbnailUrl ? (
            <img
              src={thumbnailUrl}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/5 to-primary/10">
              <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                <Play className="size-8" />
              </div>
            </div>
          )}
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/10">
            <div className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 scale-90">
              <Play className="size-6" fill="currentColor" />
            </div>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="text-base font-semibold text-foreground line-clamp-1">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{description}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <TagBadge key={tag} label={tag} />
            ))}
          </div>
          <Button
            size="sm"
            onClick={onWatch}
            className="mt-4 h-8 w-full gap-1.5 rounded-lg"
          >
            <Play className="size-3.5" />
            Watch Video
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
