
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-white border-t py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">S</div>
            <span className="text-xl font-headline font-bold">SkillSwap</span>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs">
            Empowering students to learn and grow together through peer-to-peer knowledge exchange.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-4">Platform</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/explore-skills" className="hover:text-primary">Explore Skills</Link></li>
            <li><Link href="/swap-skill" className="hover:text-primary">Swap Marketplace</Link></li>
            <li><Link href="/dashboard" className="hover:text-primary">Dashboard</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="#" className="hover:text-primary">Help Center</Link></li>
            <li><Link href="#" className="hover:text-primary">Safety Guidelines</Link></li>
            <li><Link href="#" className="hover:text-primary">Community Rules</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold mb-4">Connect</h4>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">IG</div>
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">TW</div>
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-colors cursor-pointer">FB</div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between text-xs text-muted-foreground gap-4">
        <p>© 2026 SkillSwap. Built for the future of education.</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-primary">Privacy Policy</Link>
          <Link href="#" className="hover:text-primary">Terms of Service</Link>
        </div>
      </div>
    </footer>
  )
}
