
"use client"

import Navbar from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CheckCircle2, Play, Lock, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

const lessons = [
  { id: 1, title: "Course Introduction", duration: "05:20", completed: true },
  { id: 2, title: "Getting Started with the Basics", duration: "12:45", completed: true },
  { id: 3, title: "Setting up the Environment", duration: "08:15", completed: true },
  { id: 4, title: "First Practical Project", duration: "25:30", completed: false, current: true },
  { id: 5, title: "Advanced Techniques", duration: "18:20", completed: false, locked: true },
  { id: 6, title: "Real-world Application", duration: "22:10", completed: false, locked: true },
  { id: 7, title: "Final Project Overview", duration: "10:05", completed: false, locked: true },
  { id: 8, title: "Conclusion & Next Steps", duration: "04:50", completed: false, locked: true }
]

export default function CoursePlayerPage() {
  const [currentLesson, setCurrentLesson] = useState(lessons[3])
  const [progress, setProgress] = useState(37)

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-8 px-6 lg:px-12">
        <div className="max-w-[1600px] mx-auto grid lg:grid-cols-12 gap-8 h-full">
          {/* Left Side: Player */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex items-center gap-4 text-sm font-medium">
              <Button variant="ghost" size="sm" className="rounded-full gap-2">
                <ChevronLeft className="w-4 h-4" /> Back to Dashboard
              </Button>
              <span className="text-muted-foreground">HTML Basics &rarr; Lesson 4</span>
            </div>

            <div className="aspect-video w-full bg-black rounded-3xl overflow-hidden shadow-2xl relative">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 p-6 bg-muted/20 rounded-3xl">
              <div className="space-y-1">
                <h1 className="text-2xl font-bold">{currentLesson.title}</h1>
                <p className="text-sm text-muted-foreground">Lesson 4 of 8 • Completed 3 of 8 lessons</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="rounded-full gap-2 px-6 border-primary text-primary">
                  <MessageCircle className="w-4 h-4" /> Q&A
                </Button>
                <Button className="rounded-full bg-accent text-accent-foreground px-8 font-bold" onClick={() => setProgress(prev => Math.min(prev + 12, 100))}>
                  Mark as Completed
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold">Course Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                In this lesson, we'll dive deep into our first practical project. You'll apply everything we've learned about HTML structure to build a fully functional landing page mock-up. We'll focus on semantics, structure, and accessibility principles.
              </p>
            </div>
          </div>

          {/* Right Side: Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Card className="rounded-3xl border-none shadow-sm flex flex-col h-full overflow-hidden border border-muted/20">
              <CardHeader className="bg-white border-b p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold">Course Content</h3>
                    <span className="text-xs font-bold text-muted-foreground">{progress}% Completed</span>
                  </div>
                  <Progress value={progress} className="h-2 rounded-full" />
                </div>
              </CardHeader>
              <ScrollArea className="flex-grow">
                <div className="p-2 space-y-1">
                  {lessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      onClick={() => !lesson.locked && setCurrentLesson(lesson)}
                      className={cn(
                        "w-full flex items-center justify-between p-4 rounded-2xl transition-all group",
                        lesson.current ? "bg-primary/10 text-primary" : "hover:bg-muted",
                        lesson.locked && "opacity-50 cursor-not-allowed"
                      )}
                    >
                      <div className="flex items-center gap-4 text-left">
                        {lesson.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-accent" />
                        ) : lesson.locked ? (
                          <Lock className="w-5 h-5 text-muted-foreground" />
                        ) : (
                          <div className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center",
                            lesson.current ? "border-primary" : "border-muted-foreground group-hover:border-primary"
                          )}>
                            <Play className={cn("w-2.5 h-2.5 fill-current", lesson.current ? "text-primary" : "text-transparent group-hover:text-primary")} />
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-bold leading-tight">{lesson.title}</p>
                          <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                        </div>
                      </div>
                      <ChevronRight className={cn("w-4 h-4 text-muted-foreground transition-transform", !lesson.locked && "group-hover:translate-x-1")} />
                    </button>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-6 border-t bg-muted/10">
                <Button className="w-full rounded-full bg-primary h-12">
                   Download Resources
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
