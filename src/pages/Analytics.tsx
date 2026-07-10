import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Globe2, Rocket, Sun, Telescope, Download } from 'lucide-react'
import { apodApi, neoApi, donkiApi } from '../services/nasaApi'
import { LoadingSpinner } from '../components/UI'

export default function Analytics() {
  const [stats, setStats] = useState({
    apodCount: 0,
    neoCount: 0,
    flareCount: 0,
    cmeCount: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const end = new Date().toISOString().split('T')[0]
    const start = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0]

    Promise.allSettled([
      apodApi.getRange(start, end),
      neoApi.getFeed(end),
      donkiApi.getSolarFlares(start, end),
      donkiApi.getCme(start, end),
    ]).then(([apod, neo, flare, cme]) => {
      setStats({
        apodCount: apod.status === 'fulfilled' ? (apod.value as unknown[]).length : 0,
        neoCount: neo.status === 'fulfilled' ? neo.value.element_count : 0,
        flareCount: flare.status === 'fulfilled' ? flare.value.length : 0,
        cmeCount: cme.status === 'fulfilled' ? cme.value.length : 0,
      })
    }).finally(() => setLoading(false))
  }, [])

  const statCards = [
    { label: 'APOD Images (7d)', value: stats.apodCount, icon: Telescope, color: 'nebula-purple' },
    { label: 'Near-Earth Objects', value: stats.neoCount, icon: Globe2, color: 'solar-orange' },
    { label: 'Solar Flares (30d)', value: stats.flareCount, icon: Sun, color: 'solar-yellow' },
    { label: 'CME Events (30d)', value: stats.cmeCount, icon: TrendingUp, color: 'nasa-red' },
  ]

  const barData = [
    { label: 'Mon', value: 12 },
    { label: 'Tue', value: 8 },
    { label: 'Wed', value: 15 },
    { label: 'Thu', value: 11 },
    { label: 'Fri', value: 18 },
    { label: 'Sat', value: 6 },
    { label: 'Sun', value: 9 },
  ]

  const maxBar = Math.max(...barData.map(d => d.value))

  if (loading) return <div className="p-8"><LoadingSpinner text="Loading analytics..." /></div>

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">📊 NASA Analytics Dashboard</h1>
          <p className="text-space-300 text-sm mt-1">Real-time insights from NASA data streams</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-sm text-space-300 hover:text-white transition-colors">
          <Download className="w-4 h-4" /> Export Report
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }} className="glass rounded-2xl p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-space-300 uppercase tracking-wider">{s.label}</p>
                <p className="text-3xl font-display font-bold text-white mt-2">{s.value.toLocaleString()}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl bg-${s.color}/15 flex items-center justify-center`}>
                <s.icon className={`w-5 h-5 text-${s.color}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display font-semibold text-white mb-1">Weekly API Usage</h3>
          <p className="text-xs text-space-400 mb-4">Requests per day (simulated)</p>
          <div className="flex items-end gap-3 h-48">
            {barData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.value / maxBar) * 100}%` }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="w-full rounded-t-lg bg-gradient-to-t from-nebula-purple to-aurora-cyan"
                />
                <span className="text-[10px] text-space-400">{d.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Donut Chart (CSS-based) */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display font-semibold text-white mb-1">Data Distribution</h3>
          <p className="text-xs text-space-400 mb-4">By category</p>
          <div className="flex items-center justify-center gap-8">
            <div className="relative w-40 h-40">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#1e1e4a" strokeWidth="12" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#7c3aed" strokeWidth="12"
                  strokeDasharray={`${(stats.apodCount / Math.max(stats.apodCount + stats.neoCount + stats.flareCount + stats.cmeCount, 1)) * 251.2} 251.2`} />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#f59e0b" strokeWidth="12"
                  strokeDasharray={`${(stats.neoCount / Math.max(stats.apodCount + stats.neoCount + stats.flareCount + stats.cmeCount, 1)) * 251.2} 251.2`}
                  strokeDashoffset={`-${(stats.apodCount / Math.max(stats.apodCount + stats.neoCount + stats.flareCount + stats.cmeCount, 1)) * 251.2}`} />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#10b981" strokeWidth="12"
                  strokeDasharray={`${(stats.flareCount / Math.max(stats.apodCount + stats.neoCount + stats.flareCount + stats.cmeCount, 1)) * 251.2} 251.2`}
                  strokeDashoffset={`-${((stats.apodCount + stats.neoCount) / Math.max(stats.apodCount + stats.neoCount + stats.flareCount + stats.cmeCount, 1)) * 251.2}`} />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#ef4444" strokeWidth="12"
                  strokeDasharray={`${(stats.cmeCount / Math.max(stats.apodCount + stats.neoCount + stats.flareCount + stats.cmeCount, 1)) * 251.2} 251.2`}
                  strokeDashoffset={`-${((stats.apodCount + stats.neoCount + stats.flareCount) / Math.max(stats.apodCount + stats.neoCount + stats.flareCount + stats.cmeCount, 1)) * 251.2}`} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-2xl font-display font-bold text-white">{(stats.apodCount + stats.neoCount + stats.flareCount + stats.cmeCount).toLocaleString()}</p>
                  <p className="text-[10px] text-space-400">Total Events</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-nebula-purple" /><span className="text-xs text-space-300">APOD ({stats.apodCount})</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-solar-orange" /><span className="text-xs text-space-300">NEOs ({stats.neoCount})</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-aurora-green" /><span className="text-xs text-space-300">Flares ({stats.flareCount})</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-danger-red" /><span className="text-xs text-space-300">CMEs ({stats.cmeCount})</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="glass rounded-2xl p-6">
        <h3 className="font-display font-semibold text-white mb-4">Recent Activity Feed</h3>
        <div className="space-y-3">
          {[
            { time: '2 min ago', event: 'New APOD image published', icon: Telescope, color: 'nebula-purple' },
            { time: '15 min ago', event: 'Asteroid 2026 XY12 within 0.05 AU', icon: Globe2, color: 'solar-orange' },
            { time: '1 hour ago', event: 'Solar flare detected — C-class', icon: Sun, color: 'solar-yellow' },
            { time: '3 hours ago', event: 'CME event recorded by SOHO', icon: TrendingUp, color: 'nasa-red' },
            { time: '6 hours ago', event: 'ISS completed 100,000th orbit', icon: Rocket, color: 'aurora-cyan' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-space-800/30">
              <div className={`w-8 h-8 rounded-lg bg-${item.color}/15 flex items-center justify-center flex-shrink-0`}>
                <item.icon className={`w-4 h-4 text-${item.color}`} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white">{item.event}</p>
                <p className="text-xs text-space-400">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
