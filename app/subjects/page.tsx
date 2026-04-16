"use client"

import { useState, useMemo, use } from "react"
import { Calculator, BookText, Microscope, Globe, History, Music, Palette, Zap, LucideIcon } from "lucide-react"
import { motion } from "motion/react"
import { AllSubjectsCard, SubjectsHeader, GradeFilter } from "@/components/subject"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import axios from 'axios'
import { useEffect } from "react"

interface Subject {
  id: string
  name: string
  description: string
  icon: LucideIcon
  grade: string
  resources: number
  href: string
  color: "math" | "english" | "biology" | "geography"
}

interface Modules{
  unit_id:string,
  name:string,
  course_id:string,
  description:string,
  eligible_for:string,
  prerequisites:[]|null,
  what_to_learn:[]|null,
  icon:LucideIcon
}

const allSubjects: Subject[] = [
  {
    id: "mathematics",
    name: "Mathematics",
    description: "Algebra, geometry, trigonometry, and calculus fundamentals",
    icon: Calculator,
    grade: "Grade 5-9",
    resources: 24,
    href: "/subjects/mathematics",
    color: "math",
  },
  {
    id: "english",
    name: "English",
    description: "Grammar, literature, writing, and communication skills",
    icon: BookText,
    grade: "Grade 5-9",
    resources: 18,
    href: "/subjects/english",
    color: "english",
  },
  {
    id: "biology",
    name: "Biology",
    description: "Cell structure, photosynthesis, genetics, and ecosystems",
    icon: Microscope,
    grade: "Grade 6-9",
    resources: 20,
    href: "/subjects/biology",
    color: "biology",
  },
  {
    id: "geography",
    name: "Geography",
    description: "Physical geography, human geography, and map reading",
    icon: Globe,
    grade: "Grade 6-8",
    resources: 15,
    href: "/subjects/geography",
    color: "geography",
  },
  {
    id: "history",
    name: "History",
    description: "World history, ancient civilizations, and modern events",
    icon: History,
    grade: "Grade 7-9",
    resources: 16,
    href: "/subjects/history",
    color: "geography",
  },
  {
    id: "music",
    name: "Music",
    description: "Music theory, composition, and appreciation",
    icon: Music,
    grade: "Grade 5-8",
    resources: 12,
    href: "/subjects/music",
    color: "english",
  },
  {
    id: "arts",
    name: "Visual Arts",
    description: "Drawing, painting, sculpture, and digital art",
    icon: Palette,
    grade: "Grade 5-9",
    resources: 14,
    href: "/subjects/arts",
    color: "english",
  },
  {
    id: "physics",
    name: "Physics",
    description: "Motion, forces, energy, waves, and quantum mechanics",
    icon: Zap,
    grade: "Grade 8-9",
    resources: 19,
    href: "/subjects/physics",
    color: "biology",
  },
]

export default function SubjectsPage({params}:{params:Promise<{subject:string}>}) {
 
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGrade, setSelectedGrade] = useState("all")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [allmodules,setAllModules]=useState<Modules[]>([]) //allModule can either mean subject or unit

  // need to change the column names of the unit and subject to be common

  const units_url='http://localhost:8000/course_units/allunits'
  const course_id={
    course_id:"hdhdh"
  }
  const get_units=async()=>{
    const allunits=await axios.get(units_url,{params:course_id})
    console.log("all units ", allunits.data)
    if (allunits.data.length>0){
      setAllModules(allunits.data)
    }else{
      setAllModules([])
    }
  }

  useEffect(()=>{
    get_units()
  },[])

  const filteredSubjects = useMemo(() => {
    return allmodules.filter((subject:Modules) => {
      const matchesSearch = subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        subject.description.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesGrade = selectedGrade === "all" || subject.eligible_for.includes(selectedGrade.replace("grade-", "year "))
       
      return matchesSearch && matchesGrade
      // return matchesSearch
    })
  }, [searchQuery, selectedGrade,allmodules])

  console.log('filtered subjects...',filteredSubjects)

  return (
    <div className="flex min-h-screen bg-background">
        <Sidebar mobileOpen={mobileMenuOpen} onMobileClose={() => setMobileMenuOpen(false)} />

      <div className="flex flex-1 flex-col">
         <Header onMenuClick={() => setMobileMenuOpen(true)} />

            <div className="mx-auto max-w-7xl px-4 py-8 md:px-6 lg:px-8">
        {/* Header */}
        <SubjectsHeader searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        {/* Grade Filter */}
        <GradeFilter selectedGrade={selectedGrade} onGradeChange={setSelectedGrade} />

        {/* Subjects Grid */}
        {filteredSubjects.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredSubjects.map((subject, index) => (
              <AllSubjectsCard
                key={subject.unit_id}
                id={subject.unit_id}
                name={subject.name}
                description={subject.description}
                icon={subject.icon}
                level={subject.eligible_for}
                prereqs={subject.prerequisites}
                what_to_learn={subject.what_to_learn}
                // resources={subject.resources}
                // href={subject.href}
                // color={subject.color}
                index={index}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center py-16"
          >
            <div className="text-center">
              <p className="text-lg font-semibold text-foreground mb-2">No subjects found</p>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          </motion.div>
        )}

        {/* Results Summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-8 text-center text-sm text-muted-foreground"
        >
          Showing {filteredSubjects.length} of {allSubjects.length} subjects
        </motion.div>
      </div>
        
      
      </div>
            

    </div>
  )
}
