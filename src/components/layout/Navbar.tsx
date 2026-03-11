"use client"

import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { Search, MessageSquare } from "lucide-react"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    // Set initial scroll state correctly on mount
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-white/80 backdrop-blur-lg border-b shadow-sm py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* SkillSwap Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/30">
            S
          </div>
          <span className="text-xl font-headline font-bold tracking-tight text-foreground hidden sm:block">
            SkillSwap
          </span>
        </Link>

        {/* Search Bar */}
        <div className="hidden sm:flex items-center bg-muted/50 rounded-full px-3 py-1.5 border focus-within:ring-2 focus-within:ring-primary/20 transition-all mx-4 flex-grow max-w-md">
          <Search className="w-4 h-4 text-muted-foreground shrink-0" />
          <input 
            suppressHydrationWarning
            type="text" 
            placeholder="Search skills..." 
            className="bg-transparent border-none outline-none text-sm px-2 w-full focus:ring-0"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Messages Icon */}
          <Link 
            href="/messages" 
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}
            aria-label="Messages"
          >
            <MessageSquare className="w-5 h-5" />
          </Link>
          
          {/* Login Button - Styled as a Link to avoid invalid <a><button> nesting */}
          <Link 
            href="/login" 
            className={cn(
              buttonVariants({ variant: "outline" }), 
              "rounded-full hidden md:flex border-primary text-primary hover:bg-primary/5 px-6 h-10"
            )}
          >
            Login
          </Link>
          
          {/* Get Started Button - Styled as a Link to avoid invalid <a><button> nesting */}
          <Link 
            href="/signup" 
            className={cn(
              buttonVariants({ variant: "default" }), 
              "rounded-full bg-primary text-white shadow-md shadow-primary/20 hover:scale-105 transition-transform px-6 h-10"
            )}
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}
