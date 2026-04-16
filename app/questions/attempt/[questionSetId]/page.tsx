"use client"

import { useState, use, useCallback} from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { motion } from "motion/react"
import { ArrowLeft } from "lucide-react"
import { Header } from "@/components/dashboard/header"
import { Sidebar } from "@/components/dashboard/sidebar"
import { AttemptQuestionCard, ProgressBar, NavigationButtons } from "@/components/attempt"
import { TagBadge } from "@/components/subject/tag-badge"
import { Button } from "@/components/ui/button"
import { getQuestionSet } from "@/lib/questions-data"
import axios from "axios"
import { useEffect } from "react"
// import { url } from "inspector"

export default function AttemptQuestionsPage({
  params,
}: {
  params: Promise<{ questionSetId: string }>
}) {
  
  const { questionSetId } = use(params)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [savedAnswers, setSavedAnswers] = useState<Record<number, string>>({})
  const [allquestions,setAllQuestions]=useState<any[]>([])

  const questionSet = getQuestionSet(questionSetId)
  
 
  // if (!questionSet) {
  //   notFound()
  // }

 
    useEffect(()=>{
      // console.log("firing useeffect")
    const fetch_questions=async()=>{
      const url='http://localhost:8000/assesments/get_question'
      try{
        console.log("fetching questions...")

        const fetchedquestions=await axios.get(url,{params:{assessment_id:questionSetId}})
        console.log("fetchedquestions..",fetchedquestions)
        if (fetchedquestions.data){
          const sorted_data=fetchedquestions.data.sort((a:any,b:any)=>a.question_number-b.question_number)
          console.log("sorted_data",sorted_data)
          setAllQuestions(sorted_data)
        }else{
          setAllQuestions([])
        }
  
      }catch(e){
        console.error("errror in fetching the questions ", e)
        setAllQuestions([])
      }
    }

    fetch_questions()
    console.log("hey")
  },[])

  let questions;
  if (questionSet){
    const { querrys} = questionSet
    questions=querrys
  }else{
    questions=allquestions
  }

  console.log("questions..",allquestions)

  const currentQuestion = questions?.[currentQuestionIndex]
  const attemptedCount = Object.keys(savedAnswers).length

  const subject='biology'
  const title="Database Practice Questions"







  const handleSaveAnswer = useCallback((questionId: number, answer: string) => {
    setSavedAnswers((prev) => ({ ...prev, [questionId]: answer }))
  }, [])

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const subjectDisplayNames: Record<string, string> = {
    biology: "Biology",
    mathematics: "Mathematics",
    english: "English",
    geography: "Geography",
  }

  if (!currentQuestion) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-muted-foreground">Loading questions...</p>
    </div>
  )
}

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex flex-1 flex-col">
        <Header onMenuClick={() => setMobileMenuOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl px-4 py-8 md:px-6 lg:px-8">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="mb-6 gap-2 rounded-lg text-muted-foreground hover:text-foreground"
              >
                <Link href={`/subjects/${subject}`}>
                  <ArrowLeft className="size-4" />
                  Back to {subjectDisplayNames[subject]}
                </Link>
              </Button>
            </motion.div>

            {/* Page Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {title}
              </h1>
              <div className="mt-3">
                <TagBadge
                  label={subjectDisplayNames[subject]}
                  // variant={
                  //   subject === "biology"
                  //     ? "green"
                  //      : subject === "mathematics"
                  //       ? "blue"
                  //       : subject === "english"
                  //         ? "yellow"
                  //         : "purple"
                  // }
                />
              </div>
            </motion.div>

            {/* Progress Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mb-8"
            >
              <ProgressBar current={attemptedCount} total={questions.length} />
            </motion.div>

            {/* Question Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mb-6 flex flex-wrap gap-2"
            >
              {questions.map((q, index) => (
                <button
                  key={q.question_id??q.id}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`flex size-10 items-center justify-center rounded-lg text-sm font-medium transition-all ${
                    index === currentQuestionIndex
                      ? "bg-primary text-primary-foreground shadow-md"
                      : savedAnswers[q.question_id??q.id]
                        ? "bg-[oklch(0.9_0.08_145)] text-[oklch(0.4_0.12_145)]"
                        : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </motion.div>

            {/* Current Question Card */}
            <div className="mb-8">
              <AttemptQuestionCard
                key={currentQuestion.id}
                question={currentQuestion}
                questionNumber={currentQuestionIndex + 1}
                savedAnswer={savedAnswers[currentQuestion.id] || ""}
                onSaveAnswer={(answer) =>
                  handleSaveAnswer(currentQuestion.question_id??currentQuestion.id, answer)
                }
              />
            </div>

            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <NavigationButtons
                currentQuestion={currentQuestionIndex + 1}
                totalQuestions={questions.length}
                onPrevious={handlePrevious}
                onNext={handleNext}
              />
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
