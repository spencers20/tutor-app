"use client"

import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

export function NextStepsCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <Card className="border-0 bg-gradient-to-r from-primary/5 to-accent/5 shadow-md">
        <CardHeader>
          <CardTitle>What's Next?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Keep up the great progress! You're 60% through this unit. Complete the remaining lessons and take the final assessment to unlock the next unit.
          </p>
          <div className="flex gap-3">
            <Button className="gap-2">
              Continue Learning
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline">
              Go to Programming 2
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
