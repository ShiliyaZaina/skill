
"use client"

import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Star, RefreshCw, Send, MessageSquare } from "lucide-react"
import { useState } from "react"
import { toast } from "@/hooks/use-toast"

const swapPartners = [
  { id: 1, name: "Alex Thompson", teaches: "HTML & CSS", wants: "UI/UX Design", rating: 4.9, avatar: "user1" },
  { id: 2, name: "Sarah Miller", teaches: "Graphic Design", wants: "Video Editing", rating: 4.8, avatar: "user2" },
  { id: 3, name: "Rahul Sharma", teaches: "Python", wants: "Data Viz", rating: 4.7, avatar: "user3" },
  { id: 4, name: "Emma Wilson", teaches: "Public Speaking", wants: "Content Writing", rating: 4.9, avatar: "user1" },
  { id: 5, name: "Li Na", teaches: "Mandarin Chinese", wants: "Conversational English", rating: 5.0, avatar: "user2" },
  { id: 6, name: "David Beck", teaches: "App Dev", wants: "Marketing Strategy", rating: 4.6, avatar: "user3" }
]

export default function SwapSkillPage() {
  const [selectedPartner, setSelectedPartner] = useState<any>(null)
  const [message, setMessage] = useState("")

  const handleSendRequest = () => {
    toast({
      title: "Request Sent!",
      description: `Your swap request has been sent to ${selectedPartner?.name}.`,
    })
    setMessage("")
    setSelectedPartner(null)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <Badge variant="outline" className="rounded-full px-4 py-1 border-accent text-accent-foreground">Skill Swapping</Badge>
            <h1 className="text-5xl font-headline font-bold">Exchange Knowledge</h1>
            <p className="text-muted-foreground text-lg">
              Find partners to trade skills with for free. No money required, just mutual growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {swapPartners.map((partner) => (
              <Card key={partner.id} className="rounded-[2.5rem] border-none shadow-lg bg-white overflow-hidden p-2">
                <CardContent className="p-8 space-y-8">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-16 h-16 border-4 border-muted shadow-sm">
                        <AvatarImage src={`https://picsum.photos/seed/${partner.avatar}/100/100`} />
                        <AvatarFallback>{partner.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-xl font-bold">{partner.name}</h3>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                          <span className="font-bold text-foreground">{partner.rating}</span>
                          <span>(24 Swaps)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2 p-4 bg-primary/5 rounded-3xl border border-primary/10">
                      <p className="text-[10px] uppercase font-bold text-primary tracking-widest">Offers</p>
                      <p className="font-bold text-sm leading-tight">{partner.teaches}</p>
                    </div>
                    <div className="space-y-2 p-4 bg-secondary/5 rounded-3xl border border-secondary/10">
                      <p className="text-[10px] uppercase font-bold text-secondary-foreground tracking-widest">Wants</p>
                      <p className="font-bold text-sm leading-tight">{partner.wants}</p>
                    </div>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        onClick={() => setSelectedPartner(partner)}
                        className="w-full rounded-full h-14 text-lg bg-foreground hover:bg-foreground/90 gap-2 shadow-xl shadow-foreground/10"
                      >
                        <RefreshCw className="w-5 h-5" /> Request Swap
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-3xl max-w-md">
                      <DialogHeader className="space-y-4">
                        <DialogTitle className="text-2xl font-bold">Request Skill Swap</DialogTitle>
                        <div className="flex items-center gap-4 p-4 bg-muted rounded-2xl">
                          <Avatar>
                            <AvatarImage src={`https://picsum.photos/seed/${partner.avatar}/100/100`} />
                            <AvatarFallback>{partner.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-bold">Swap with {partner.name}</p>
                            <p className="text-xs text-muted-foreground">You teach {partner.wants} • They teach {partner.teaches}</p>
                          </div>
                        </div>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <p className="text-sm font-medium">Personalize your message</p>
                        <Textarea 
                          value={message || `Hey ${partner.name}! I noticed you want to learn ${partner.wants}. I'm quite proficient in it and would love to trade it for your lessons on ${partner.teaches}. Let's connect!`}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Why do you want to swap?"
                          className="min-h-[120px] rounded-2xl"
                        />
                      </div>
                      <DialogFooter>
                        <Button variant="ghost" className="rounded-full">Cancel</Button>
                        <Button onClick={handleSendRequest} className="rounded-full bg-primary px-8">
                          Send Request <Send className="ml-2 w-4 h-4" />
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
