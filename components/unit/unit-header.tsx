"use client"

import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BookOpen, Play } from "lucide-react"
import Link from "next/link"

type UnitHeaderProps={
  id:string|undefined,
  name:string,
  description:string
}

export function UnitHeader({id,name,description}:UnitHeaderProps) {
  const resource_link=`/subjects/${id}/resources`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-0 bg-gradient-to-r from-primary/10 to-accent/10 shadow-md">
        <CardHeader>
          <div className="space-y-2">
            <CardTitle className="text-3xl">{name}</CardTitle>
            <p className="text-muted-foreground">
              {description}
            </p>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Section */}
          {/* <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Progress</span>
              <span className="text-primary">60%</span>
            </div>
            <Progress value={60} className="h-2" />
          </div> */}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button className="gap-2" size="lg">
              <Play className="h-4 w-4" />
              Continue Learning
            </Button>
            <Button variant="outline" size="lg" className="gap-2">
              <BookOpen className="h-4 w-4" />
              <Link href={resource_link}>View Resources</Link>
              
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
