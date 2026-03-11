"use client"

import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Button, buttonVariants } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Play, Calendar, BookOpen, Search, MessageSquare } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

export default function DashboardPage() {
  const ongoingCourses = [
    { title: "HTML Basics", teacher: "Alex Chen", progress: 65, img: "coding" },
    { title: "UI/UX Figma", teacher: "Marco Ross", progress: 30, img: "design" }
  ]

  const recommendations = [
    { title: "JavaScript Pro", teacher: "Sarah J", price: "$12.00", img: "js" },
    { title: "Python Intro", teacher: "Emily W", price: "$15.00", img: "python" }
  ]

  return (
    <div className="min-h-screen bg-[#FDFEFE] flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-28 pb-20 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Welcome Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-headline font-bold">Welcome back, Rahul! 👋</h1>
              <p className="text-muted-foreground">You have 2 lessons to complete today.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="rounded-full gap-2" suppressHydrationWarning>
                <Calendar className="w-4 h-4" /> Schedule
              </Button>
              <Button className="rounded-full bg-primary gap-2" suppressHydrationWarning>
                <BookOpen className="w-4 h-4" /> Resume Learning
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column: Learning Progress */}
            <div className="lg:col-span-2 space-y-8">
              <section className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold">Continue Learning</h2>
                  <Link href="/my-courses" className="text-primary text-sm font-medium hover:underline">View all</Link>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {ongoingCourses.map((course, i) => (
                    <Card key={i} className="rounded-3xl border-none shadow-sm bg-white overflow-hidden p-0 border border-muted/20">
                      <CardContent className="p-0">
                        <div className="relative h-32">
                          <Image 
                            src={`https://picsum.photos/seed/${course.img}/600/400`} 
                            fill 
                            alt={course.title} 
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <Button size="icon" className="rounded-full w-12 h-12 bg-white/90 text-primary" suppressHydrationWarning>
                              <Play className="w-6 h-6 fill-primary" />
                            </Button>
                          </div>
                        </div>
                        <div className="p-6 space-y-4">
                          <div className="space-y-1">
                            <h3 className="font-bold">{course.title}</h3>
                            <p className="text-xs text-muted-foreground">By {course.teacher}</p>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs font-medium">
                              <span>Progress</span>
                              <span>{course.progress}%</span>
                            </div>
                            <Progress value={course.progress} className="h-2 rounded-full" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              <Tabs defaultValue="available" className="w-full">
                <TabsList className="bg-muted/50 p-1 rounded-full w-fit mb-6">
                  <TabsTrigger value="available" className="rounded-full px-6">Available to Learn</TabsTrigger>
                  <TabsTrigger value="teach" className="rounded-full px-6">Skills You Teach</TabsTrigger>
                  <TabsTrigger value="requests" className="rounded-full px-6">Swap Requests</TabsTrigger>
                </TabsList>
                
                <TabsContent value="available">
                  <div className="grid sm:grid-cols-3 gap-4">
                    {recommendations.map((item, i) => (
                      <Card key={i} className="rounded-3xl border-none shadow-sm overflow-hidden p-0 border border-muted/10">
                        <div className="relative h-32">
                          <Image src={`https://picsum.photos/seed/${item.img}/300/200`} fill alt={item.title} className="object-cover" />
                        </div>
                        <div className="p-4 space-y-2">
                          <h4 className="font-bold text-sm leading-tight">{item.title}</h4>
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-muted-foreground">{item.teacher}</span>
                            <span className="text-sm font-bold text-primary">{item.price}</span>
                          </div>
                        </div>
                      </Card>
                    ))}
                    <Card className="rounded-3xl border-2 border-dashed border-muted bg-transparent flex flex-col items-center justify-center p-6 text-center space-y-3">
                      <Search className="w-8 h-8 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">Find more skills tailored to your interests.</p>
                      <Button variant="ghost" size="sm" className="text-primary text-xs font-bold" suppressHydrationWarning>Explore All</Button>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="teach">
                   <div className="flex flex-col items-center justify-center p-12 text-center space-y-4 bg-muted/20 rounded-[2.5rem]">
                      <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                        <BookOpen className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold">Ready to share your knowledge?</h3>
                      <p className="text-muted-foreground max-w-xs">Start creating your first course and help other students grow.</p>
                      <Button className="rounded-full bg-accent text-accent-foreground font-bold px-8" suppressHydrationWarning>Create New Course</Button>
                   </div>
                </TabsContent>

                <TabsContent value="requests">
                  <div className="space-y-4">
                    {[1, 2].map((_, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-white border border-muted/50 rounded-2xl">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10" />
                          <div>
                            <p className="text-sm font-bold">Swap request from {i === 0 ? 'Alex' : 'Sarah'}</p>
                            <p className="text-xs text-muted-foreground">Wants to learn UI/UX, teaches HTML</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="rounded-full px-4" suppressHydrationWarning>Decline</Button>
                          <Button size="sm" className="rounded-full bg-primary px-4" suppressHydrationWarning>Accept</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right Column: Sidebar */}
            <div className="space-y-8">
              <Card className="rounded-[2.5rem] bg-foreground text-white p-8 border-none overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
                <div className="space-y-6 relative z-10">
                  <h3 className="text-xl font-bold">Your Profile</h3>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-2xl font-bold">R</div>
                    <div>
                      <p className="font-bold text-lg">Rahul Sharma</p>
                      <p className="text-sm text-white/60">Skill Swapper</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                    <div className="text-center">
                      <p className="text-2xl font-bold">4.8</p>
                      <p className="text-[10px] uppercase text-white/40 font-bold tracking-widest">Rating</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold">12</p>
                      <p className="text-[10px] uppercase text-white/40 font-bold tracking-widest">Courses</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full rounded-full border-white/20 hover:bg-white/10 text-white" suppressHydrationWarning>
                    Edit Profile
                  </Button>
                </div>
              </Card>

              <Card className="rounded-[2.5rem] p-8 border-none shadow-sm">
                <CardHeader className="p-0 mb-6">
                  <CardTitle className="text-xl font-bold flex items-center justify-between">
                    Live Sessions
                    <Badge className="bg-accent text-accent-foreground">Today</Badge>
                  </CardTitle>
                </CardHeader>
                <div className="space-y-6">
                  {[
                    { time: "2:00 PM", title: "Figma Workshop", tutor: "Marco R" },
                    { time: "5:30 PM", title: "JS Q&A Session", tutor: "Sarah J" }
                  ].map((session, i) => (
                    <div key={i} className="flex gap-4 group cursor-pointer">
                      <div className="text-xs font-bold text-primary w-14 pt-1">{session.time}</div>
                      <div className="space-y-1 flex-grow">
                        <p className="font-bold group-hover:text-primary transition-colors">{session.title}</p>
                        <p className="text-xs text-muted-foreground">with {session.tutor}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full rounded-full text-muted-foreground text-xs" suppressHydrationWarning>View full schedule</Button>
                </div>
              </Card>

              <Card className="rounded-[2.5rem] bg-secondary/10 p-8 border-none">
                 <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary-foreground">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold">Chat with Peers</h4>
                    <p className="text-xs text-muted-foreground">You have 3 unread messages in your inbox.</p>
                    <Link 
                      href="/messages" 
                      className={cn(buttonVariants({ variant: "secondary" }), "w-full rounded-full font-bold")}
                    >
                      Open Messages
                    </Link>
                 </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
