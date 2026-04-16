"use client"

import { motion } from "motion/react"
import { UnitHeader, SummaryPrerequisites, LearningRoadmap, ResourcesSection, NextStepsCard } from "../../../components/unit"
import { use } from "react"

interface searchParameters{
  id:string,
  what_to_learn:[]|null,
  name:string,
  description:string,
  prereqs:[]|null
}

export default function UnitPage({params,searchParams}:{params:Promise<{subject?:string}>,searchParams:Promise<searchParameters>}) {
  // const {id}=params
  const parameters=use(searchParams)
  const resolvedparams=use(params)
  const id=parameters.id ||resolvedparams.subject
  const what_to_learn=parameters.what_to_learn
  const name=parameters.name
  const description=parameters.description
  const prereqs=parameters.prereqs

  console.log("id...",id,"name",resolvedparams)
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="space-y-8"
        >
          {/* Header */}
          <UnitHeader 
          id={id}
          name={name}
          description={description}
           />

          {/* Summary and Prerequisites */}
          <SummaryPrerequisites
          summary={what_to_learn}
          prereqs={prereqs} />

          {/* Learning Roadmap - Most Important */}
          <LearningRoadmap id={id}  />

          {/* Resources Section */}
          {/* <ResourcesSection /> */}

          {/* Next Steps */}
          {/* <NextStepsCard /> */}
        </motion.div>
      </div>
    </div>
  )
}
