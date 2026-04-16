"use client"

import { motion, AnimatePresence } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Play, HelpCircle, Sparkles, X } from "lucide-react"
import { useState } from "react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

import { Badge } from '@/components/ui/badge'; 
interface NodePopoverProps {
  node: {
    id: string
    title: string
    description: string
    status:string
  }
  onClose: () => void
}

export function NodePopover({ node, onClose }: NodePopoverProps) {
   const [milestoneProgress, setMilestoneProgress] = useState<string>(node.status);
  const handleMarkCompleted = (node_status: string) => {
    // setMilestoneProgress((prev) => ({
    //   ...prev,
    //   [milestoneId]: 'completed',
    // }));
    setMilestoneProgress(node_status)
  };
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 flex items-center justify-center"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 10 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 10 }}
          onClick={(e) => e.stopPropagation()}
          className="z-50 w-full max-w-md"
        >
          <Card className="border-0 shadow-2xl">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
              <div>
                <CardTitle className="text-xl">{node.title}</CardTitle>
                <p className="mt-1 text-sm text-muted-foreground">
                  {node.description}
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1 hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <BookOpen className="h-4 w-4" />
                  Notes
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Play className="h-4 w-4" />
                  Video
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <HelpCircle className="h-4 w-4" />
                  Questions
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  AI Tutor
                </Button>
              </div>
            </CardContent>
          </Card>
          {/* <Popover >
            <PopoverTrigger asChild>
                <button
                  // onClick={() => {
                  //   setSelectednode(node.status);
                  //   // setOpenPopover(true);
                  // }}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-200 ${node.status === 'completed'
                      ? 'border-green-200 bg-green-50 hover:bg-green-100'
                      : node.status === 'current'
                        ? 'border-blue-300 bg-blue-50 hover:bg-blue-100 ring-1 ring-blue-200'
                        : 'border-gray-200 bg-gray-50 hover:bg-gray-100 opacity-60'
                    }`}
                  disabled={node.status === 'locked'}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">
                        {node.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        {node.description}
                      </p>
                    </div>
                    <Badge
                      variant={
                        node.status === 'completed'
                          ? 'default'
                          : node.status === 'current'
                            ? 'secondary'
                            : 'outline'
                      }
                      className="ml-3 shrink-0"
                    >
                      {node.status === 'completed'
                        ? 'Completed'
                        : node.status === 'current'
                          ? 'Current'
                          : 'Locked'}
                    </Badge>
                  </div>
                </button>
              </PopoverTrigger>
          <PopoverContent className="w-80">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{node.title}</h3>
                        <p className="text-sm text-slate-600 mt-2">
                          {node.description}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          if (node.status === 'current') {
                            handleMarkCompleted(node.status);
                          }
                        }}
                        disabled={node.status=== 'locked'}
                        className={`ml-2 px-2 py-1 rounded text-xs font-semibold whitespace-nowrap transition-colors ${
                             node.status === 'completed'
                            ? 'bg-green-100 text-green-700 border border-green-300'
                            : node.status === 'current'
                              ? 'bg-blue-100 text-blue-700 border border-blue-300 hover:bg-blue-200 cursor-pointer'
                              : 'bg-gray-100 text-gray-500 border border-gray-300 cursor-not-allowed'
                        }`}
                      >
                        {node.status === 'completed'
                          ? 'Completed'
                          : node.status === 'current'
                            ? 'In Progress'
                            : 'Not Started'}
                      </button>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-slate-700">
                        Resources:
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={node.status === 'locked'}
                        >
                          Notes
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={node.status === 'locked'}
                        >
                          Video
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={node.status === 'locked'}
                        >
                          Questions
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={node.status === 'locked'}
                        >
                          AI Tutor
                        </Button>
                      </div>
                    </div>

                    {node.status !== 'locked' && (
                      <Button className="w-full bg-blue-500 hover:bg-blue-600">
                        {node.status === 'completed'
                          ? 'Review'
                          : 'Continue Learning'}
                      </Button>
                    )}
                  </div>
                </PopoverContent>
          </Popover> */}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
