"use client"

import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Star, Search, Filter } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

const skills = [
  { id: 1, title: "HTML Basics for Web", teacher: "Alex Chen", level: "Beginner", rating: 4.8, reviews: 120, price: "$9.99", img: "coding" },
  { id: 2, title: "JavaScript Fundamentals", teacher: "Sarah Jones", level: "Intermediate", rating: 4.9, reviews: 450, price: "Swap Only", img: "js" },
  { id: 3, title: "UI/UX Design with Figma", teacher: "Marco Ross", level: "Beginner", rating: 4.7, reviews: 89, price: "$14.99", img: "design" },
  { id: 4, title: "Python Data Science", teacher: "Dr. Emily Watt", level: "Advanced", rating: 4.9, reviews: 1200, price: "$19.99", img: "python" },
  { id: 5, title: "Digital Marketing Mastery", teacher: "Rahul Sen", level: "Intermediate", rating: 4.6, reviews: 230, price: "$12.00", img: "marketing" },
  { id: 6, title: "Pro Video Editing", teacher: "Chris Low", level: "Intermediate", rating: 4.8, reviews: 340, price: "Swap Only", img: "video" },
  { id: 7, title: "Graphic Design Basics", teacher: "Elena Fox", level: "Beginner", rating: 4.5, reviews: 156, price: "$9.99", img: "graphic" },
  { id: 8, title: "DSLR Photography", teacher: "Sam Rivers", level: "Beginner", rating: 4.9, reviews: 67, price: "$24.99", img: "photo" },
  { id: 9, title: "Public Speaking 101", teacher: "Jordan Bee", level: "Beginner", rating: 4.8, reviews: 45, price: "$10.00", img: "speech" },
  { id: 10, title: "App Dev with React Native", teacher: "Kevin Zhang", level: "Advanced", rating: 4.7, reviews: 92, price: "Swap Only", img: "app" },
  { id: 11, title: "Content Writing Pro", teacher: "Maya Lin", level: "Intermediate", rating: 4.6, reviews: 78, price: "$8.99", img: "writing" },
  { id: 12, title: "Social Media Strategy", teacher: "Tanya G", level: "Beginner", rating: 4.4, reviews: 112, price: "$11.00", img: "social" },
  { id: 13, title: "Node.js Backend Dev", teacher: "Igor S", level: "Advanced", rating: 4.9, reviews: 204, price: "$19.99", img: "node" },
  { id: 14, title: "Illustration with Procreate", teacher: "Yuki M", level: "Intermediate", rating: 4.8, reviews: 33, price: "Swap Only", img: "art" },
  { id: 15, title: "Machine Learning Intro", teacher: "Priya K", level: "Advanced", rating: 4.7, reviews: 55, price: "$29.99", img: "ai" },
  { id: 16, title: "Financial Literacy for Students", teacher: "Ben O", level: "Beginner", rating: 4.9, reviews: 412, price: "Free", img: "finance" },
  { id: 17, title: "Music Production Essentials", teacher: "Leo D", level: "Intermediate", rating: 4.5, reviews: 29, price: "$15.00", img: "music" },
  { id: 18, title: "3D Modeling with Blender", teacher: "Artur V", level: "Intermediate", rating: 4.8, reviews: 144, price: "Swap Only", img: "3d" },
  { id: 19, title: "Ethical Hacking Intro", teacher: "Shadow", level: "Advanced", rating: 4.6, reviews: 88, price: "$22.00", img: "sec" },
  { id: 20, title: "Yoga & Mindfulness", teacher: "Peace S", level: "Beginner", rating: 4.9, reviews: 90, price: "$5.00", img: "yoga" }
]

export default function ExploreSkillsPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Header & Filter */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-headline font-bold">Explore Skills Marketplace</h1>
              <p className="text-muted-foreground">Learn from fellow students at affordable prices.</p>
            </div>
            
            <div className="flex w-full md:w-auto items-center gap-3">
              <div className="relative flex-grow md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input suppressHydrationWarning placeholder="Search for any skill..." className="pl-10 rounded-full bg-white border-muted shadow-sm" />
              </div>
              <Button variant="outline" className="rounded-full gap-2 px-5" suppressHydrationWarning>
                <Filter className="w-4 h-4" /> Filter
              </Button>
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
            {["All", "Coding", "Design", "Marketing", "Video", "Writing", "Business", "Music", "Photography"].map((cat) => (
              <Button key={cat} variant={cat === "All" ? "default" : "secondary"} className="rounded-full whitespace-nowrap px-6" suppressHydrationWarning>
                {cat}
              </Button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {skills.map((skill) => (
              <Card key={skill.id} className="course-card-hover group border-none shadow-md overflow-hidden flex flex-col">
                <div className="relative aspect-video">
                  <Image 
                    src={`https://picsum.photos/seed/${skill.img}/600/400`} 
                    fill 
                    alt={skill.title} 
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1.5 text-xs font-bold shadow-sm">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    {skill.rating}
                  </div>
                  <Badge className="absolute top-4 left-4 bg-primary/90 text-white font-medium border-none backdrop-blur-sm">
                    {skill.level}
                  </Badge>
                </div>
                <CardContent className="p-6 flex-grow space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">{skill.title}</h3>
                    <p className="text-sm text-muted-foreground">By {skill.teacher}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-foreground">{skill.price}</span>
                    <span className="text-xs text-muted-foreground">{skill.reviews} reviews</span>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex gap-2">
                  <Link 
                    href={`/course/${skill.id}`} 
                    className={cn(buttonVariants({ variant: "default" }), "flex-1 rounded-full")}
                  >
                    Enroll
                  </Link>
                  <Link 
                    href="/swap-skill"
                    className={cn(buttonVariants({ variant: "outline" }), "rounded-full border-secondary text-secondary-foreground hover:bg-secondary/5 px-3")}
                  >
                    Swap
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center pt-8">
            <Button variant="outline" className="rounded-full px-8" suppressHydrationWarning>Load More Skills</Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
