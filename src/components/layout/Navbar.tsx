
"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Search, Bell, MessageSquare, User, Menu } from "lucide-react"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-white/80 backdrop-blur-lg border-b shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/30">
            S
          </div>
          <span className="text-xl font-headline font-bold tracking-tight text-foreground hidden sm:block">
            SkillSwap
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 font-medium text-muted-foreground">
          <Link href="/explore-skills" className="hover:text-primary transition-colors">Explore</Link>
          <Link href="/swap-skill" className="hover:text-primary transition-colors">Swap Skills</Link>
          <Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center bg-muted/50 rounded-full px-3 py-1.5 border focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search skills..." 
              className="bg-transparent border-none outline-none text-sm px-2 w-32 focus:w-48 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-1 md:gap-3">
            <Button variant="ghost" size="icon" className="rounded-full hidden sm:flex">
              <Bell className="w-5 h-5" />
            </Button>
            <Link href="/messages">
              <Button variant="ghost" size="icon" className="rounded-full">
                <MessageSquare className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" className="rounded-full hidden md:flex border-primary text-primary hover:bg-primary/5">
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="rounded-full bg-primary text-white shadow-md shadow-primary/20 hover:scale-105 transition-transform">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
