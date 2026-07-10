import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Telescope, Globe, Image, Rocket, Sun, Satellite,
  Brain, BarChart3, GraduationCap, ArrowRight, Sparkles, Zap
} from 'lucide-react'
import { apodApi, getApodImageUrl } from '../services/nasaApi'
import type { ApodData } from '../types'
import { SectionHeader } from '../components/UI'

const modules = [
  { path: '/apod', title: 'Astronomy Picture', desc: 'Daily featured astronomy image from NASA', icon: Telescope, color: 'nebula-purple', badge: 'Daily' },
  { path: '/asteroids', title: 'Asteroid Tracker', desc: 'Track near-Earth objects and asteroids', icon: Globe, color: 'solar-orange', badge: 'Live' },
  { path: '/earth', title: 'Earth Viewer', desc: 'Satellite imagery of our planet', icon: Image, color: 'aurora-green', badge: 'Epic' },
  { path: '/missions', title: 'Mission Dashboard', desc: 'Track NASA missions and space exploration', icon: Rocket, color: 'nasa-blue', badge: 'Active' },
  { path: '/weather', title: 'Space Weather', desc: 'Solar flares, CMEs, and geomagnetic storms', icon: Sun, color: 'solar-yellow', badge: 'Real-time' },
  { path: '/satellites', title: 'Satellite Explorer', desc: 'Search satellite imagery and data', icon: Satellite, color: 'aurora-cyan', badge: 'Archive' },
  { path: '/ai', title: 'AI Assistant', desc: 'AI-powered space knowledge assistant', icon: Brain, color: 'nebula-pink', badge: 'New' },
  { path: '/analytics', title: 'Analytics Dashboard', desc: 'NASA data insights and trends', icon: BarChart3, color: 'aurora-green', badge: 'Data' },
  { path: '/education', title: 'Education Platform', desc: 'Courses and interactive learning', icon: GraduationCap, color: 'nebula-purple', badge: 'Learn' },
]

export default function Home() {
  const navigate = useNavigate()
  const [apod, setApod] = useState<ApodData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apodApi.getToday().then(setApod).catch(console.error).finally(() => setLoading(false))
  }, [])

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } }
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-8">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-space-800 via-space-700 to-nebula-purple/20 border border-space-600/30 p-8 lg:p-12"
      >
        <div className="absolute inset-0 bg-starfield opacity-40" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-nebula-purple" />
            <span className="text-xs font-medium text-nebula-purple uppercase tracking-wider">Hauzral Space Intelligence Platform</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-display font-bold text-white mb-3">
            Explore the <span className="text-gradient">Universe</span>
          </h1>
          <p className="text-space-300 text-lg max-w-2xl mb-6">
            Discover astronomy, track asteroids, monitor space weather, and learn about the cosmos — all powered by NASA's free APIs and AI.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/apod')}
              className="px-6 py-3 bg-nebula-purple text-white rounded-xl font-medium hover:bg-nebula-purple/80 transition-colors flex items-center gap-2"
            >
              <Zap className="w-4 h-4" /> Today's Picture
            </button>
            <button
              onClick={() => navigate('/ai')}
              className="px-6 py-3 glass text-white rounded-xl font-medium hover:bg-space-600/50 transition-colors flex items-center gap-2"
            >
              <Brain className="w-4 h-4" /> Ask AI Assistant
            </button>
          </div>
        </div>
      </motion.section>

      {/* Today's AOD Preview */}
      {apod && !loading && (
        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <SectionHeader
            title="Today's Astronomy Picture"
            subtitle={apod.date}
            action={
              <button onClick={() => navigate('/apod')} className="text-sm text-nebula-purple hover:text-nebula-purple/80 flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </button>
            }
          />
          <div
            onClick={() => navigate('/apod')}
            className="relative rounded-2xl overflow-hidden cursor-pointer group"
          >
            <div className="aspect-[21/9] bg-space-800">
              <img
                src={getApodImageUrl(apod)}
                alt={apod.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-xl font-display font-bold text-white mb-1">{apod.title}</h3>
              <p className="text-sm text-gray-300 line-clamp-2 max-w-2xl">{apod.explanation}</p>
            </div>
          </div>
        </motion.section>
      )}

      {/* Modules Grid */}
      <section>
        <SectionHeader title="Platform Modules" subtitle="Explore every feature of HSIP" />
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {modules.map((m) => (
            <motion.div key={m.path} variants={item}>
              <div
                onClick={() => navigate(m.path)}
                className="glass rounded-2xl p-5 cursor-pointer group hover:border-space-400/30 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl bg-${m.color}/15 flex items-center justify-center text-${m.color} flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <m.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-semibold text-white text-sm">{m.title}</h3>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full bg-${m.color}/20 text-${m.color} font-medium`}>
                        {m.badge}
                      </span>
                    </div>
                    <p className="text-xs text-space-300 mt-1">{m.desc}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  )
}
