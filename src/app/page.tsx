import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Star, Users, Zap, ShieldCheck } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

export default function LandingPage() {
  const popularSkills = [
    { title: "UI/UX Design", students: 1200, rating: 4.8, img: "design-course" },
    { title: "Python Basics", students: 2500, rating: 4.9, img: "coding-course" },
    { title: "Video Editing", students: 800, rating: 4.7, img: "video-course" },
    { title: "Digital Marketing", students: 1500, rating: 4.6, img: "marketing-course" }
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Hero Section */}
        <section className="px-6 py-20 md:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <Badge variant="secondary" className="px-4 py-1.5 rounded-full text-secondary-foreground font-semibold bg-secondary/20">
                🚀 Join 10k+ Students Swapping Skills
              </Badge>
              <h1 className="text-5xl md:text-7xl font-headline font-extrabold leading-tight text-foreground">
                Learn Skills. <br />
                <span className="text-primary">Share Knowledge.</span> <br />
                Grow Together.
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                SkillSwap connects students who want to learn with students who can teach — making learning affordable, social, and accessible for everyone.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/signup" 
                  className={cn(buttonVariants({ size: "lg" }), "rounded-full px-8 h-14 text-lg bg-primary hover:scale-105 transition-transform shadow-lg shadow-primary/20")}
                >
                  Get Started Free
                </Link>
                <Link 
                  href="/explore-skills" 
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-8 h-14 text-lg border-2 hover:bg-muted")}
                >
                  Explore Skills
                </Link>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-muted">
                      <Image src={`https://picsum.photos/seed/face${i}/50/50`} width={32} height={32} alt="User" />
                    </div>
                  ))}
                </div>
                <span>Loved by 10,000+ students across 500+ colleges</span>
              </div>
            </div>
            
            <div className="relative animate-fade-in [animation-delay:200ms]">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border-8 border-white">
                <Image 
                  src="https://picsum.photos/seed/hero/800/600" 
                  width={800} 
                  height={600} 
                  alt="Student learning"
                  className="w-full object-cover"
                  data-ai-hint="student learning"
                />
                <div className="absolute bottom-6 left-6 right-6 glass-morphism p-4 rounded-2xl flex items-center justify-between border-white/40">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold">JS</div>
                    <div>
                      <p className="font-bold text-sm">Next Lesson: JavaScript Basics</p>
                      <p className="text-xs text-muted-foreground">Progress: 65%</p>
                    </div>
                  </div>
                  <Button size="sm" className="rounded-full h-8 px-4" suppressHydrationWarning>Resume</Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section className="bg-white py-24 px-6">
          <div className="max-w-7xl mx-auto text-center space-y-4 mb-16">
            <h2 className="text-4xl font-headline font-bold">How SkillSwap Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Peer-to-peer learning made simple, affordable, and effective.</p>
          </div>
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
            {[
              { icon: <Users className="w-8 h-8 text-primary" />, title: "Create Your Profile", desc: "List the skills you know and the ones you're dying to learn. Set your goals." },
              { icon: <Zap className="w-8 h-8 text-accent" />, title: "Find Your Match", desc: "Search for affordable courses or find a partner to exchange skills with directly." },
              { icon: <ShieldCheck className="w-8 h-8 text-secondary" />, title: "Learn & Grow", desc: "Connect via chat, attend live sessions, or watch pre-recorded lessons at your pace." }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-4 group">
                <div className="w-20 h-20 rounded-3xl bg-muted flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3 duration-300">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Popular Skills */}
        <section className="py-24 px-6 bg-background">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl font-headline font-bold">Most Popular Skills</h2>
              <p className="text-muted-foreground">The most in-demand skills among students right now.</p>
            </div>
            <Link 
              href="/explore-skills" 
              className={cn(buttonVariants({ variant: "ghost" }), "text-primary font-bold group")}
            >
              View All Skills <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          
          <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {popularSkills.map((skill, i) => (
              <Card key={i} className="course-card-hover overflow-hidden rounded-3xl border-none shadow-md">
                <div className="relative h-48">
                  <Image 
                    src={`https://picsum.photos/seed/${skill.img}/600/400`} 
                    fill 
                    alt={skill.title} 
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 text-xs font-bold">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    {skill.rating}
                  </div>
                </div>
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-lg font-bold line-clamp-1">{skill.title}</h3>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{skill.students}+ Students</span>
                    <Badge variant="outline" className="font-normal border-accent text-accent-foreground">Beginner</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 py-24">
          <div className="max-w-5xl mx-auto rounded-[3rem] bg-primary p-12 md:p-20 text-center space-y-8 relative overflow-hidden shadow-2xl shadow-primary/30">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-white relative z-10">
              Ready to start your learning journey?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto relative z-10">
              Join thousands of students who are already learning, teaching, and growing together on SkillSwap.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <Link 
                href="/signup" 
                className={cn(buttonVariants({ size: "lg" }), "rounded-full bg-white text-primary hover:bg-white/90 h-14 px-8 text-lg font-bold")}
              >
                Create Account
              </Link>
              <Link 
                href="/swap-skill" 
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full bg-transparent border-white/30 text-white hover:bg-white/10 h-14 px-8 text-lg")}
              >
                Explore Swaps
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
