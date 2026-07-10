import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home, Telescope, Globe, Rocket, Sun, Satellite,
  Brain, BarChart3, GraduationCap, Image, Menu, X,
  Search, ChevronDown, Sparkles
} from 'lucide-react'

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/apod', label: 'Astronomy Picture', icon: Telescope },
  { path: '/asteroids', label: 'Asteroid Tracker', icon: Globe },
  { path: '/earth', label: 'Earth Viewer', icon: Image },
  { path: '/missions', label: 'Missions', icon: Rocket },
  { path: '/weather', label: 'Space Weather', icon: Sun },
  { path: '/satellites', label: 'Satellite Explorer', icon: Satellite },
  { path: '/ai', label: 'AI Assistant', icon: Brain },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/education', label: 'Education', icon: GraduationCap },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-space-900">
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex flex-col glass border-r border-space-600/30 transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-4 flex items-center gap-3 border-b border-space-600/30">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nebula-purple to-aurora-cyan flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {sidebarOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden">
              <h1 className="font-display font-bold text-sm text-white leading-tight">HSIP</h1>
              <p className="text-[10px] text-space-300">Space Intelligence</p>
            </motion.div>
          )}
        </div>

        <nav className="flex-1 py-3 overflow-y-auto">
          {navItems.map((item) => {
            const active = location.pathname === item.path
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all duration-200
                  ${active
                    ? 'text-white bg-gradient-to-r from-nebula-purple/20 to-aurora-cyan/10 border-r-2 border-nebula-purple'
                    : 'text-space-300 hover:text-white hover:bg-space-700/50'
                  }`}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-nebula-purple' : ''}`} />
                {sidebarOpen && <span className="whitespace-nowrap">{item.label}</span>}
              </button>
            )
          })}
        </nav>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-4 border-t border-space-600/30 text-space-400 hover:text-white transition-colors"
        >
          <ChevronDown className={`w-5 h-5 transition-transform ${sidebarOpen ? 'rotate-90' : '-rotate-90'}`} />
        </button>
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-72 glass z-50 lg:hidden flex flex-col"
            >
              <div className="p-4 flex items-center justify-between border-b border-space-600/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nebula-purple to-aurora-cyan flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h1 className="font-display font-bold text-sm text-white">HSIP</h1>
                    <p className="text-[10px] text-space-300">Space Intelligence</p>
                  </div>
                </div>
                <button onClick={() => setMobileOpen(false)} className="text-space-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 py-3 overflow-y-auto">
                {navItems.map((item) => {
                  const active = location.pathname === item.path
                  return (
                    <button
                      key={item.path}
                      onClick={() => navigate(item.path)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all
                        ${active
                          ? 'text-white bg-gradient-to-r from-nebula-purple/20 to-aurora-cyan/10 border-r-2 border-nebula-purple'
                          : 'text-space-300 hover:text-white hover:bg-space-700/50'
                        }`}
                    >
                      <item.icon className={`w-5 h-5 ${active ? 'text-nebula-purple' : ''}`} />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="glass border-b border-space-600/30 px-4 lg:px-6 py-3 flex items-center gap-4 flex-shrink-0">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden text-space-300 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>

          <form onSubmit={handleSearch} className="flex-1 max-w-xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-space-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anything... Mars, Black Holes, ISS, Artemis..."
              className="w-full bg-space-800/50 border border-space-600/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-space-400 focus:outline-none focus:border-nebula-purple/50 focus:ring-1 focus:ring-nebula-purple/30 transition-all"
            />
          </form>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-aurora-green/10 border border-aurora-green/20">
              <div className="w-2 h-2 rounded-full bg-aurora-green animate-pulse-glow" />
              <span className="text-xs text-aurora-green font-medium">Live</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
