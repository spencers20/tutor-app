"use client"

import { useState, use, useEffect } from "react"
import { notFound } from "next/navigation"
import { Sparkles, Bot } from "lucide-react"
import { motion } from "motion/react"
import { Header } from "@/components/dashboard/header"
import { Sidebar } from "@/components/dashboard/sidebar"
import {
  SubjectHeader,
  SubjectTabs,
  ResourceCard,
  QuestionCard,
  VideoCard,
  GenerateQuestionModal,
  LoadMoreButton,
} from "@/components/subject"
import type { TabValue } from "@/components/subject"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import axios from "axios"
import { url } from "inspector"

interface ResourceType{
  _id:string;
  type:string;
  assesment_type:string;
  name:string;
  url:string;
  eligible_for:string;
  isglobal:boolean;
  created_at:string
}

// Subject-specific data configuration
const subjectConfigs: Record<string, {
  displayName: string
  notesData: Array<{ id: number; title: string; description: string; tags: string[],noteId:string,pdfUrl:string}>
  practiceQuestionsData: Array<{ id: number; title: string; topic?: string; tags: string[],attemptId:string }>
  pastPapersData: Array<{ id: number; title: string; tags: string[] }>
  aiGeneratedData: Array<{ id: number; title: string; tags: string[]; questionCount: number }>
  videosData: Array<{ id: number; title: string; description: string; tags: string[] }>
}> = {
  biology: {
    displayName: "Biology",
    notesData: [
      {
        id: 1,
        title: "Photosynthesis Notes",
        description: "Detailed explanation of the photosynthesis process in plants.",
        tags: ["Biology", "Grade 6", "Photosynthesis", "KLB"],
        noteId: "photosynthesis-notes",
        pdfUrl: "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
      },
      {
        id: 2,
        title: "Cell Structure Notes",
        description: "Overview of plant and animal cells.",
        tags: ["Biology", "Cells", "Grade 7"],
        noteId: "cell-structure-notes",
        pdfUrl: "https://4s2ziyskbnnsx3d5.public.blob.vercel-storage.com/AGRICULTURE%20Grade%206%2030.07.2024.pdf",
      },
      {
        id: 3,
        title: "DNA and Genetics Notes",
        description: "Introduction to genetics and DNA structure.",
        tags: ["Biology", "Genetics", "Grade 8"],
        noteId: "dna-genetics-notes",
        pdfUrl: "https://3pum5qwjd8qrcfrj.public.blob.vercel-storage.com/DBMS.pdf",
      },
    ],
    practiceQuestionsData: [
      {
        id: 1,
        title: "Cell Structure Practice Questions",
        topic: "Cell Structure",
        tags: ["Biology", "Practice", "Cells", "Grade 7"],
        attemptId: "cell-structure-practice",
      },
      {
        id: 2,
        title: "Photosynthesis Practice Questions",
        topic: "Photosynthesis",
        tags: ["Biology", "Practice", "Photosynthesis"],
        attemptId: "photosynthesis-practice",
      },
    ],
    pastPapersData: [
      { id: 1, title: "KCSE Biology 2023", tags: ["KCSE", "Past Paper", "Biology"] },
      { id: 2, title: "KCSE Biology 2022", tags: ["KCSE", "Past Paper", "Biology"] },
    ],
    aiGeneratedData: [
      { id: 1, title: "Photosynthesis Quiz", tags: ["AI Generated", "Biology", "Photosynthesis"], questionCount: 10 },
      { id: 2, title: "Cell Structure Quiz", tags: ["AI Generated", "Biology", "Cells"], questionCount: 15 },
    ],
    videosData: [
      { id: 1, title: "Photosynthesis Explained", description: "Animation explaining how plants produce energy.", tags: ["Biology", "Photosynthesis", "Grade 6"] },
      { id: 2, title: "Cell Structure Animation", description: "Visual explanation of plant and animal cells.", tags: ["Biology", "Cells"] },
      { id: 3, title: "DNA Replication Explained", description: "Video explaining how DNA duplicates.", tags: ["Biology", "Genetics"] },
    ],
  },
  mathematics: {
    displayName: "Mathematics",
    notesData: [
      {
        id: 1,
        title: "Algebra Fundamentals",
        description: "Introduction to algebraic expressions and equations.",
        tags: ["Mathematics", "Algebra", "Grade 7"],
        noteId: "algebra-fundamentals",
        pdfUrl: "https://3pum5qwjd8qrcfrj.public.blob.vercel-storage.com/DBMS.pdf",
      },
      {
        id: 2,
        title: "Geometry Basics",
        description: "Understanding shapes, angles, and measurements.",
        tags: ["Mathematics", "Geometry", "Grade 6"],
        noteId: "geometry-basics",
        pdfUrl: "https://3pum5qwjd8qrcfrj.public.blob.vercel-storage.com/DBMS.pdf",
      },
      {
        id: 3,
        title: "Trigonometry Notes",
        description: "Sine, cosine, tangent and their applications.",
        tags: ["Mathematics", "Trigonometry", "Grade 9"],
        noteId: "trigonometry-notes",
        pdfUrl: "https://3pum5qwjd8qrcfrj.public.blob.vercel-storage.com/DBMS.pdf",
      },
    ],
    practiceQuestionsData: [
      {
        id: 1,
        title: "Algebra Practice Questions",
        topic: "Linear Equations",
        tags: ["Mathematics", "Practice", "Algebra"],
        attemptId: "algebra-practice",
      },
      {
        id: 2,
        title: "Geometry Practice Questions",
        topic: "Triangles",
        tags: ["Mathematics", "Practice", "Geometry"],
        attemptId: "geometry-practice",
      },
    ],
    pastPapersData: [
      { id: 1, title: "KCSE Mathematics 2023", tags: ["KCSE", "Past Paper", "Mathematics"] },
      { id: 2, title: "KCSE Mathematics 2022", tags: ["KCSE", "Past Paper", "Mathematics"] },
    ],
    aiGeneratedData: [
      { id: 1, title: "Algebra Quiz", tags: ["AI Generated", "Mathematics", "Algebra"], questionCount: 12 },
      { id: 2, title: "Geometry Quiz", tags: ["AI Generated", "Mathematics", "Geometry"], questionCount: 10 },
    ],
    videosData: [
      { id: 1, title: "Solving Linear Equations", description: "Step-by-step guide to solving equations.", tags: ["Mathematics", "Algebra"] },
      { id: 2, title: "Introduction to Geometry", description: "Basic concepts of shapes and angles.", tags: ["Mathematics", "Geometry"] },
      { id: 3, title: "Trigonometry Made Easy", description: "Understanding trigonometric ratios.", tags: ["Mathematics", "Trigonometry"] },
    ],
  },
  english: {
    displayName: "English",
    notesData: [
      {
        id: 1,
        title: "Grammar Essentials",
        description: "Parts of speech, sentence structure, and punctuation.",
        tags: ["English", "Grammar", "Grade 6"],
        noteId: "grammar-essentials",
        pdfUrl: "https://3pum5qwjd8qrcfrj.public.blob.vercel-storage.com/DBMS.pdf",
      },
      {
        id: 2,
        title: "Essay Writing Guide",
        description: "How to structure and write compelling essays.",
        tags: ["English", "Writing", "Grade 8"],
        noteId: "essay-writing-guide",
        pdfUrl: "https://3pum5qwjd8qrcfrj.public.blob.vercel-storage.com/DBMS.pdf",
      },
      {
        id: 3,
        title: "Literature Analysis",
        description: "Techniques for analyzing prose and poetry.",
        tags: ["English", "Literature", "Grade 9"],
        noteId: "literature-analysis",
        pdfUrl: "https://3pum5qwjd8qrcfrj.public.blob.vercel-storage.com/DBMS.pdf",
      },
    ],
    practiceQuestionsData: [
      {
        id: 1,
        title: "Grammar Practice Questions",
        topic: "Sentence Structure",
        tags: ["English", "Practice", "Grammar"],
        attemptId: "grammar-practice",
      },
      {
        id: 2,
        title: "Reading Comprehension Practice",
        topic: "Reading",
        tags: ["English", "Practice", "Comprehension"],
        attemptId: "comprehension-practice",
      },
    ],
    pastPapersData: [
      { id: 1, title: "KCSE English 2023", tags: ["KCSE", "Past Paper", "English"] },
      { id: 2, title: "KCSE English 2022", tags: ["KCSE", "Past Paper", "English"] },
    ],
    aiGeneratedData: [
      { id: 1, title: "Grammar Quiz", tags: ["AI Generated", "English", "Grammar"], questionCount: 15 },
      { id: 2, title: "Vocabulary Quiz", tags: ["AI Generated", "English", "Vocabulary"], questionCount: 20 },
    ],
    videosData: [
      { id: 1, title: "Mastering Grammar", description: "Complete guide to English grammar rules.", tags: ["English", "Grammar"] },
      { id: 2, title: "Essay Writing Tips", description: "How to write better essays.", tags: ["English", "Writing"] },
      { id: 3, title: "Poetry Analysis", description: "Understanding poetic devices and themes.", tags: ["English", "Literature"] },
    ],
  },
  geography: {
    displayName: "Geography",
    notesData: [
      {
        id: 1,
        title: "Physical Geography",
        description: "Landforms, climate, and natural processes.",
        tags: ["Geography", "Physical", "Grade 7"],
        noteId: "physical-geography",
        pdfUrl: "https://3pum5qwjd8qrcfrj.public.blob.vercel-storage.com/DBMS.pdf",
      },
      {
        id: 2,
        title: "Human Geography",
        description: "Population, settlements, and economic activities.",
        tags: ["Geography", "Human", "Grade 8"],
        noteId: "human-geography",
        pdfUrl: "https://3pum5qwjd8qrcfrj.public.blob.vercel-storage.com/DBMS.pdf",
      },
      {
        id: 3,
        title: "Map Reading Skills",
        description: "Understanding maps, scales, and coordinates.",
        tags: ["Geography", "Maps", "Grade 6"],
        noteId: "map-reading-skills",
        pdfUrl: "https://3pum5qwjd8qrcfrj.public.blob.vercel-storage.com/DBMS.pdf",
      },
    ],
    practiceQuestionsData: [
      {
        id: 1,
        title: "Physical Geography Practice Questions",
        topic: "Landforms",
        tags: ["Geography", "Practice", "Physical"],
        attemptId: "physical-geography-practice",
      },
      {
        id: 2,
        title: "Map Reading Skills Practice",
        topic: "Map Reading",
        tags: ["Geography", "Practice", "Maps"],
        attemptId: "map-skills-practice",
      },
    ],
    pastPapersData: [
      { id: 1, title: "KCSE Geography 2023", tags: ["KCSE", "Past Paper", "Geography"] },
      { id: 2, title: "KCSE Geography 2022", tags: ["KCSE", "Past Paper", "Geography"] },
    ],
    aiGeneratedData: [
      { id: 1, title: "Climate Quiz", tags: ["AI Generated", "Geography", "Climate"], questionCount: 10 },
      { id: 2, title: "Map Reading Quiz", tags: ["AI Generated", "Geography", "Maps"], questionCount: 12 },
    ],
    videosData: [
      { id: 1, title: "Understanding Weather", description: "How weather systems work.", tags: ["Geography", "Climate"] },
      { id: 2, title: "Reading Topographic Maps", description: "Guide to map interpretation.", tags: ["Geography", "Maps"] },
      { id: 3, title: "Plate Tectonics", description: "How continents move and earthquakes happen.", tags: ["Geography", "Physical"] },
    ],
  },
}

// Valid subject slugs
const validSubjects = Object.keys(subjectConfigs)



export default function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const { subject } = use(params)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [practiceQuestions,setPracticeQuestions]=useState<any[]>([])
  const [notes_Data,setNotesData]=useState<any[]>([])
  const [assessments_data,setAssessmentData]=useState<any[]>([])
  const [activeTab, setActiveTab] = useState<TabValue>("notes")
  const [modalOpen, setModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

    // Validate subject
  // if (!validSubjects.includes(subject)) {
  //   notFound()
  // }

  const config = subjectConfigs[subject]

  console.log("subject", subject)
  const fetchallresources=async()=>{
    const url='http://localhost:8000/resources/all_resources'
    const allresources=await axios.get(url,{params:{unit_id:subject}})
    console.log("all resources ", allresources.data)

     if(allresources.data.length>0){
      // gegt notes data
      const notes_data=allresources.data.filter((r:any)=>r.type==='notes')
      notes_data.length>0?setNotesData(notes_data):setNotesData(config.notesData)
        //  get assessments data
      const assesments_data=allresources.data.filter((r:any)=>r.type==='assessments')
      console.log("assesments_data",assesments_data)
      
      const practice_questions=assesments_data.filter((pd:any)=>pd.assesment_type==='revision questions')
      console.log("practice...questions",practice_questions)
      practice_questions.length>0?setPracticeQuestions(practice_questions):setPracticeQuestions(config?.practiceQuestionsData??[])


      
         }
    // else{
    //       notes_Data
    //   }
  }

  useEffect(()=>{
    fetchallresources()
  },[])

  console.log("tytteee",practiceQuestions)



  const handleGenerate = (data: { topic: string; count: number; difficulty: string }) => {
    console.log("Generating questions:", data)
  }

  const filterItems = <T extends { title: string; tags: string[] }>(items: T[]) => {
    if (!searchQuery) return items
    const query = searchQuery.toLowerCase()
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(query) //||
        // item.tags.some((tag) => tag.toLowerCase().includes(query))
    )
  }
  notes_Data.forEach((nd)=>{
    localStorage.setItem(`${nd._id}_pdfurl`,nd.url)
    localStorage.setItem(`${nd._id}_pdftitle`,nd.name)
    localStorage.setItem(`${nd._id}_unitid`,subject)

  })
  

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar mobileOpen={mobileMenuOpen} onMobileClose={() => setMobileMenuOpen(false)} />

      <div className="flex flex-1 flex-col">
        <Header onMenuClick={() => setMobileMenuOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-4xl px-4 py-8 md:px-6 lg:px-8">
            <SubjectHeader
              subjectName={config?.displayName??'biology'}
              searchPlaceholder={`Search ${config?.displayName??'biology'} resources, titles, or tags...`}
              onSearch={setSearchQuery}
            />

            <SubjectTabs activeTab={activeTab} onTabChange={setActiveTab} />

            {/* Notes Section */}
            {activeTab === "notes" && (
              <motion.div
                key="notes"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {filterItems(notes_Data??config.notesData).map((note, index) => (
                  <ResourceCard
                    key={note._id??note.id}
                    title={note.name??note.title}
                    description={note.description}
                    tags={note.tags}
                    index={index}
                    viewHref={`/notes/view/${note._id??note.noteId}`}
                    pdfUrl={note.url??note .pdfUrl}
                  />
                ))}
                <LoadMoreButton onClick={() => {}} />
              </motion.div>
            )}

            {/* Practice Questions Section */}
            {
              
            activeTab === "practice" && (
              <motion.div
                key="practice"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {
                filterItems(practiceQuestions).map((question, index) => (
                  <QuestionCard
                    key={question._id}
                    title={question.name??question.title}
                    topic={question.topic}
                    // questionCount={}
                    tags={question.tags}
                    index={index}
                    variant="practice"
                    attemptHref={`/questions/attempt/${question._id??question.attemptId}`}
                    answersHref={`/questions/answers/${question._id??question.attemptId}`}
                  />
                ))}
                <LoadMoreButton onClick={() => {}} />
              </motion.div>
            )}

            {/* Past Papers Section */}
            {activeTab === "pastPapers" && (
              <motion.div
                key="pastPapers"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {filterItems(config.pastPapersData).map((paper, index) => (
                  <QuestionCard
                    key={paper.id}
                    title={paper.title}
                    tags={paper.tags}
                    index={index}
                    variant="pastPaper"
                  />
                ))}
                <LoadMoreButton onClick={() => {}} />
              </motion.div>
            )}

            {/* AI Generated Questions Section */}
            {activeTab === "aiGenerated" && (
              <motion.div
                key="aiGenerated"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <Button
                  onClick={() => setModalOpen(true)}
                  size="lg"
                  className="gap-2 rounded-xl"
                >
                  <Sparkles className="size-5" />
                  Generate Questions
                </Button>

                <div>
                  <h3 className="mb-4 text-lg font-semibold text-foreground">
                    Previously Generated Questions
                  </h3>
                  <div className="space-y-4">
                    {filterItems(config.aiGeneratedData).map((question, index) => (
                      <QuestionCard
                        key={question.id}
                        title={question.title}
                        tags={question.tags}
                        questionCount={question.questionCount}
                        index={index}
                        variant="aiGenerated"
                      />
                    ))}
                  </div>
                </div>
                <LoadMoreButton onClick={() => {}} />
              </motion.div>
            )}

            {/* Videos Section */}
            {activeTab === "videos" && (
              <motion.div
                key="videos"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filterItems(config.videosData).map((video, index) => (
                    <VideoCard
                      key={video.id}
                      title={video.title}
                      description={video.description}
                      tags={video.tags}
                      index={index}
                    />
                  ))}
                </div>
                <LoadMoreButton onClick={() => {}} />
              </motion.div>
            )}

            {/* Study with AI Section */}
            {activeTab === "studyAi" && (
              <motion.div
                key="studyAi"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Card className="border-dashed border-border bg-muted/30">
                  <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Bot className="size-8" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-foreground">
                      AI Tutor Coming Soon
                    </h3>
                    <p className="mt-2 max-w-sm text-muted-foreground">
                      Get personalized help from our AI tutor. Ask questions, get explanations,
                      and study smarter.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </main>
      </div>

      <GenerateQuestionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onGenerate={handleGenerate}
      />
    </div>
  )
}
