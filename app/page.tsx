"use client"

import { useState } from "react"
import { Calculator, BookText, Microscope, Globe, FileText, HelpCircle, Sparkles, Wand2 } from "lucide-react"
import { Header } from "@/components/dashboard/header"
import { Sidebar } from "@/components/dashboard/sidebar"
import { WelcomeSection } from "@/components/dashboard/welcome-section"
import { ContinueLearningCard } from "@/components/dashboard/continue-learning-card"
import { SubjectCard } from "@/components/dashboard/subject-card"
import { QuickActionCard } from "@/components/dashboard/quick-action-card"

const subjects = [
  { name: "Mathematics", icon: Calculator, color: "math" as const, resourceCount: 24, href: "/subjects/mathematics" },
  { name: "English", icon: BookText, color: "english" as const, resourceCount: 18, href: "/subjects/english" },
  { name: "Biology", icon: Microscope, color: "biology" as const, resourceCount: 20, href: "/subjects/biology" },
  { name: "Geography", icon: Globe, color: "geography" as const, resourceCount: 15, href: "/subjects/geography" },
]

const quickActions = [
  { label: "Study Notes", icon: FileText, color: "notes" as const, description: "Review your saved notes" },
  { label: "Practice Questions", icon: HelpCircle, color: "practice" as const, description: "Test your knowledge" },
  { label: "AI Tutor", icon: Sparkles, color: "tutor" as const, description: "Get personalized help" },
  { label: "Generate Questions", icon: Wand2, color: "generate" as const, description: "Create custom quizzes" },
]

export default function DashboardPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar mobileOpen={mobileMenuOpen} onMobileClose={() => setMobileMenuOpen(false)} />

      <div className="flex flex-1 flex-col">
        <Header onMenuClick={() => setMobileMenuOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 lg:px-8">
            <WelcomeSection
              name="Ryan"
              quote="Small steps every day lead to big knowledge."
            />

            <ContinueLearningCard subject="Mathematics" topic="Algebra" progress={65} />

            {/* My Subjects Section */}
            <section className="mb-10 p-5">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">My Subjects</h2>
                {/* <button className="text-sm font-medium text-primary transition-colors hover:text-primary/80">
                  View all
                </button> */}
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {subjects.map((subject, index) => (
                  <SubjectCard
                    key={subject.name}
                    name={subject.name}
                    icon={subject.icon}
                    color={subject.color}
                    resourceCount={subject.resourceCount}
                    index={index}
                    href={subject.href}
                  />
                ))}
              </div>
            </section>

            {/* Quick Actions Section */}
            <section>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">Quick Actions</h2>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {quickActions.map((action, index) => (
                  <QuickActionCard
                    key={action.label}
                    label={action.label}
                    icon={action.icon}
                    color={action.color}
                    description={action.description}
                    index={index}
                  />
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
