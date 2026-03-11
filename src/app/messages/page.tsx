
"use client"

import Navbar from "@/components/layout/Navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, MoreHorizontal, Phone, Video, Search, Image as ImageIcon, Smile } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

const chats = [
  { id: 1, name: "Alex Chen", lastMessage: "I'll be online at 5 PM for our swap!", time: "10:30 AM", unread: 2, avatar: "user1", active: true },
  { id: 2, name: "Sarah Jones", lastMessage: "How's the project going?", time: "Yesterday", avatar: "user2" },
  { id: 3, name: "Marco Ross", lastMessage: "Thanks for the feedback!", time: "Tuesday", avatar: "user3" },
  { id: 4, name: "Dr. Emily Watt", lastMessage: "Please check your email.", time: "Monday", avatar: "user1" }
]

const messages = [
  { id: 1, text: "Hi Alex! I'm really looking forward to our skill swap sessions.", sender: "me", time: "10:15 AM" },
  { id: 2, text: "Hey! Me too. I've been wanting to learn UI/UX for a while now.", sender: "them", time: "10:20 AM" },
  { id: 3, text: "Awesome! I'll be teaching you Figma basics first. Does Wednesday work?", sender: "me", time: "10:25 AM" },
  { id: 4, text: "Yes, that works perfectly. I'll be online at 5 PM for our swap!", sender: "them", time: "10:30 AM" }
]

export default function MessagesPage() {
  const [inputText, setInputText] = useState("")

  return (
    <div className="min-h-screen bg-[#F9FAFF] flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-4 px-6 h-[calc(100vh-64px)] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-12 h-full bg-white rounded-[3rem] shadow-2xl shadow-primary/5 border overflow-hidden">
          
          {/* Contacts List */}
          <div className="col-span-12 md:col-span-4 border-r flex flex-col h-full bg-muted/10">
            <div className="p-6 space-y-4">
              <h2 className="text-2xl font-bold">Messages</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search chats..." className="pl-10 rounded-full border-none bg-white shadow-sm" />
              </div>
            </div>
            
            <ScrollArea className="flex-grow">
              <div className="px-2 space-y-1">
                {chats.map((chat) => (
                  <button
                    key={chat.id}
                    className={cn(
                      "w-full flex items-center gap-4 p-4 rounded-3xl transition-all",
                      chat.active ? "bg-white shadow-sm" : "hover:bg-white/50"
                    )}
                  >
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={`https://picsum.photos/seed/${chat.avatar}/100/100`} />
                        <AvatarFallback>{chat.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                    </div>
                    <div className="flex-grow text-left overflow-hidden">
                      <div className="flex justify-between items-center mb-1">
                        <p className="font-bold text-sm truncate">{chat.name}</p>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">{chat.time}</p>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{chat.lastMessage}</p>
                    </div>
                    {chat.unread && (
                      <div className="w-5 h-5 bg-primary text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                        {chat.unread}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Window */}
          <div className="hidden md:col-span-8 md:flex flex-col h-full bg-white">
            {/* Header */}
            <div className="p-6 border-b flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={`https://picsum.photos/seed/user1/100/100`} />
                  <AvatarFallback>AC</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-bold">Alex Chen</h3>
                  <p className="text-xs text-green-500 font-bold">Online</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="rounded-full"><Phone className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full"><Video className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full"><MoreHorizontal className="w-5 h-5" /></Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-grow p-8">
              <div className="space-y-6">
                {messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={cn(
                      "flex flex-col max-w-[70%] space-y-1",
                      msg.sender === "me" ? "ml-auto items-end" : "items-start"
                    )}
                  >
                    <div className={cn(
                      "px-6 py-4 rounded-[2rem]",
                      msg.sender === "me" 
                        ? "bg-primary text-white rounded-br-none" 
                        : "bg-muted text-foreground rounded-bl-none"
                    )}>
                      <p className="text-sm">{msg.text}</p>
                    </div>
                    <span className="text-[10px] text-muted-foreground font-bold px-2">{msg.time}</span>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-6 bg-muted/10 border-t">
              <div className="flex items-center gap-3 bg-white p-2 pl-4 rounded-full shadow-sm border focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground"><Smile className="w-5 h-5" /></Button>
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground"><ImageIcon className="w-5 h-5" /></Button>
                <input 
                  type="text" 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type your message..." 
                  className="bg-transparent border-none outline-none text-sm flex-grow px-2"
                />
                <Button 
                  className="rounded-full bg-primary w-10 h-10 p-0 shadow-lg shadow-primary/30"
                  disabled={!inputText}
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
