import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Zap, Activity, Clock, Radio } from 'lucide-react'
import { donkiApi } from '../services/nasaApi'
import type { DonkiEvent } from '../types'
import { LoadingSpinner, ErrorMessage } from '../components/UI'

export default function SpaceWeather() {
  const [flares, setFlares] = useState<DonkiEvent[]>([])
  const [cme, setCme] = useState<DonkiEvent[]>([])
  const [storms, setStorms] = useState<DonkiEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'flares' | 'cme' | 'storms'>('flares')

  useEffect(() => {
    const end = new Date().toISOString().split('T')[0]
    const start = new Date(Date.now() - 30 * 86400000).toISOString().split('T')[0]

    Promise.all([
      donkiApi.getSolarFlares(start, end).catch(() => [] as DonkiEvent[]),
      donkiApi.getCme(start, end).catch(() => [] as DonkiEvent[]),
      donkiApi.getGeostorms(start, end).catch(() => [] as DonkiEvent[]),
    ]).then(([f, c, s]) => {
      setFlares(f)
      setCme(c)
      setStorms(s)
    })
    .catch((e) => setError(e.message))
    .finally(() => setLoading(false))
  }, [])

  const tabs = [
    { id: 'flares' as const, label: 'Solar Flares', icon: Zap, count: flares.length, color: 'solar-orange' },
    { id: 'cme' as const, label: 'CMEs', icon: Radio, count: cme.length, color: 'nasa-red' },
    { id: 'storms' as const, label: 'Geomagnetic Storms', icon: Activity, count: storms.length, color: 'nebula-purple' },
  ]

  const activeData = activeTab === 'flares' ? flares : activeTab === 'cme' ? cme : storms

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-white">🌞 Space Weather Center</h1>
        <p className="text-space-300 text-sm mt-1">Monitor solar activity, geomagnetic storms, and space weather events</p>
      </div>

      {loading && <LoadingSpinner text="Fetching space weather data..." />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {tabs.map((tab) => (
              <motion.div key={tab.id} whileHover={{ scale: 1.02 }}
                onClick={() => setActiveTab(tab.id)}
                className={`glass rounded-xl p-5 cursor-pointer transition-all ${activeTab === tab.id ? `border-${tab.color}/30 glow-${tab.color.replace('solar-', '').replace('nasa-', '').replace('nebula-', '')}` : ''}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-${tab.color}/15 flex items-center justify-center`}>
                    <tab.icon className={`w-5 h-5 text-${tab.color}`} />
                  </div>
                  <div>
                    <p className="text-xs text-space-300 uppercase tracking-wider">{tab.label}</p>
                    <p className="text-xl font-display font-bold text-white">{tab.count}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* KPI Index Simulation */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-aurora-green/15 flex items-center justify-center">
                <Activity className="w-5 h-5 text-aurora-green" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-white">Current Kp Index</h3>
                <p className="text-xs text-space-300">Geomagnetic activity level</p>
              </div>
            </div>
            <div className="flex items-end gap-1 h-20">
              {Array.from({ length: 9 }, (_, i) => {
                const kp = i + 1
                const isActive = kp <= (storms.length > 0 ? Math.min(storms.length + 2, 9) : 2)
                const color = kp <= 4 ? 'bg-aurora-green' : kp <= 6 ? 'bg-solar-orange' : 'bg-danger-red'
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: isActive ? `${(kp / 9) * 100}%` : '10%' }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className={`w-full rounded-t ${isActive ? color : 'bg-space-600'}`}
                    />
                    <span className="text-[10px] text-space-400">{kp}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Events List */}
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display font-semibold text-white mb-4">
              {activeTab === 'flares' ? 'Solar Flares' : activeTab === 'cme' ? 'Coronal Mass Ejections' : 'Geomagnetic Storms'} — Last 30 Days
            </h3>
            {activeData.length === 0 ? (
              <p className="text-space-400 text-sm py-8 text-center">No events recorded in the last 30 days</p>
            ) : (
              <div className="space-y-3">
                {activeData.slice(0, 20).map((event) => (
                  <div key={event.activityID} className="flex items-center justify-between p-3 rounded-xl bg-space-800/50 hover:bg-space-700/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-solar-orange animate-pulse-glow" />
                      <div>
                        <p className="text-sm text-white font-medium">{event.sourceLocation || 'Unknown Location'}</p>
                        <p className="text-xs text-space-400">{event.note || 'Space weather event'}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-space-300 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(event.eventDate).toLocaleDateString()}
                      </p>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${event.active === 'true' ? 'bg-aurora-green/15 text-aurora-green' : 'bg-space-600/50 text-space-400'}`}>
                        {event.active === 'true' ? 'Active' : 'Completed'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
