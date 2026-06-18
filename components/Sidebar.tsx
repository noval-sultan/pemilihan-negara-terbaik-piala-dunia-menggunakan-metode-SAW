'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Trophy, Home, ClipboardList, Flag, Calculator, BarChart3, Upload,
  Sparkles
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', path: '/', icon: Home },
  { name: 'Kriteria', path: '/kriteria', icon: ClipboardList },
  { name: 'Alternatif', path: '/alternatif', icon: Flag },
  { name: 'Perhitungan SAW', path: '/perhitungan', icon: Calculator },
  { name: 'Hasil & Ranking', path: '/hasil', icon: BarChart3 },
  { name: 'Upload Data', path: '/upload', icon: Upload },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="sidebar-panel sticky top-0 h-screen flex flex-col w-[280px] flex-shrink-0 z-30 hidden md:flex shadow-2xl">
      {/* Brand area dengan efek gradien dan glow */}
      <div className="relative px-6 pt-8 pb-6 border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent pointer-events-none" />
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-accent/30 blur-lg rounded-full" />
            <div className="relative w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-accent to-amber-600 shadow-gold">
              <Trophy size={20} className="text-black" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-white to-accent bg-clip-text text-transparent">
              SPK Piala Dunia
            </span>
            <span className="text-[11px] font-mono text-accent/80 tracking-wider">METODE SAW</span>
          </div>
        </div>
        {/* Decorative line */}
        <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        <div className="mb-4 px-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted/70">Main Menu</p>
        </div>
        {menuItems.map(item => {
          const isActive = pathname === item.path
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`
                group relative flex items-center gap-3 px-3 py-2.5 rounded-xl
                transition-all duration-300 ease-out
                ${isActive 
                  ? 'text-accent bg-accent/10 shadow-md translate-x-1' 
                  : 'text-secondary hover:text-white hover:bg-white/5 hover:translate-x-1'
                }
              `}
            >
              {/* Active indicator bar */}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-accent shadow-glow" />
              )}
              
              <item.icon 
                size={20} 
                className={`transition-all duration-200 ${isActive ? 'text-accent drop-shadow-glow' : 'text-muted group-hover:text-accent'}`}
              />
              
              <span className={`text-sm font-medium transition-all duration-200 ${isActive ? 'tracking-wide' : ''}`}>
                {item.name}
              </span>
              
              {/* Hover gloss effect */}
              {!isActive && (
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Footer dengan info versi & decorative */}
      <div className="mt-auto p-5 border-t border-white/10">
        <div className="relative">
          <div className="flex items-center justify-between text-xs text-muted">
            <div className="flex items-center gap-2">
              <Sparkles size={12} className="text-accent" />
              <span>v2.0 — SAW Engine</span>
            </div>
            <span className="font-mono text-[10px] text-accent/60">PREMIUM</span>
          </div>
          <div className="mt-3 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
          <p className="text-[10px] text-center text-muted/50 mt-3">
            © 2025 • Sistem Pendukung Keputusan
          </p>
        </div>
      </div>
    </aside>
  )
}