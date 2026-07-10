import { useState } from 'react'
import { motion } from 'framer-motion'
import { Rocket, Calendar, Users, MapPin } from 'lucide-react'

const missions = [
  { name: 'Artemis', status: 'Active', type: 'Crewed', year: '2022-', description: 'Return to the Moon and prepare for Mars missions', agency: 'NASA', destination: 'Moon', crew: 4, color: 'nebula-purple' },
  { name: 'James Webb Space Telescope', status: 'Active', type: 'Observatory', year: '2021-', description: 'Most powerful space telescope, observing infrared universe', agency: 'NASA/ESA/CSA', destination: 'L2 Orbit', crew: 0, color: 'aurora-cyan' },
  { name: 'Perseverance Rover', status: 'Active', type: 'Rover', year: '2021-', description: 'Searching for signs of ancient life on Mars', agency: 'NASA', destination: 'Mars', crew: 0, color: 'solar-orange' },
  { name: 'Ingenuity Helicopter', status: 'Active', type: 'Helicopter', year: '2021-', description: 'First powered flight on another planet', agency: 'NASA', destination: 'Mars', crew: 0, color: 'solar-yellow' },
  { name: 'Voyager 1', status: 'Active', type: 'Probe', year: '1977-', description: 'Farthest human-made object from Earth, in interstellar space', agency: 'NASA', destination: 'Interstellar', crew: 0, color: 'nebula-purple' },
  { name: 'Voyager 2', status: 'Active', type: 'Probe', year: '1977-', description: 'Second spacecraft to enter interstellar space', agency: 'NASA', destination: 'Interstellar', crew: 0, color: 'nebula-purple' },
  { name: 'Hubble Space Telescope', status: 'Active', type: 'Observatory', year: '1990-', description: 'Iconic telescope that has transformed our understanding of the universe', agency: 'NASA/ESA', destination: 'LEO', crew: 0, color: 'aurora-cyan' },
  { name: 'International Space Station', status: 'Active', type: 'Station', year: '1998-', description: 'Largest modular space station in low Earth orbit', agency: 'NASA/Roscosmos/JAXA/ESA/CSA', destination: 'LEO', crew: 7, color: 'aurora-green' },
  { name: 'Curiosity Rover', status: 'Active', type: 'Rover', year: '2012-', description: 'Studying Mars climate and geology', agency: 'NASA', destination: 'Mars', crew: 0, color: 'solar-orange' },
  { name: 'Parker Solar Probe', status: 'Active', type: 'Probe', year: '2018-', description: 'Closest spacecraft to the Sun', agency: 'NASA', destination: 'Sun', crew: 0, color: 'solar-yellow' },
  { name: 'Mars Sample Return', status: 'Planned', type: 'Sample Return', year: '2026+', description: 'Bringing Martian samples back to Earth', agency: 'NASA/ESA', destination: 'Mars → Earth', crew: 0, color: 'nasa-blue' },
  { name: 'Europa Clipper', status: 'En Route', type: 'Probe', year: '2024-', description: 'Studying Jupiter\'s moon Europa for habitability', agency: 'NASA', destination: 'Europa', crew: 0, color: 'aurora-cyan' },
]

export default function Missions() {
  const [filter, setFilter] = useState<string>('All')
  const [search, setSearch] = useState('')

  const types = ['All', ...new Set(missions.map(m => m.type))]

  const filtered = missions.filter(m => {
    if (filter !== 'All' && m.type !== filter) return false
    if (search && !m.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const statusColor: Record<string, string> = {
    Active: 'aurora-green',
    Planned: 'solar-yellow',
    'En Route': 'aurora-cyan',
    Completed: 'space-300',
  }

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-white">🚀 Mission Dashboard</h1>
        <p className="text-space-300 text-sm mt-1">Track every NASA mission and space exploration endeavor</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Total Missions</p>
          <p className="text-2xl font-display font-bold text-white mt-1">{missions.length}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Active</p>
          <p className="text-2xl font-display font-bold text-aurora-green mt-1">{missions.filter(m => m.status === 'Active').length}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Crewed</p>
          <p className="text-2xl font-display font-bold text-nebula-purple mt-1">{missions.filter(m => m.crew > 0).length}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Destinations</p>
          <p className="text-2xl font-display font-bold text-aurora-cyan mt-1">{new Set(missions.map(m => m.destination)).size}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search missions..."
          className="flex-1 bg-space-800/50 border border-space-600/50 rounded-xl px-4 py-2.5 text-sm text-white placeholder-space-400 focus:outline-none focus:border-nebula-purple/50" />
        <div className="flex gap-2 flex-wrap">
          {types.map(t => (
            <button key={t} onClick={() => setFilter(t)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${filter === t ? 'bg-nebula-purple text-white' : 'glass text-space-300 hover:text-white'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Mission Cards */}
      <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-4" layout>
        {filtered.map((mission) => (
          <motion.div key={mission.name} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="glass rounded-2xl p-5 hover:border-space-400/30 transition-all group">
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl bg-${mission.color}/15 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                <Rocket className={`w-5 h-5 text-${mission.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-display font-semibold text-white">{mission.name}</h3>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full bg-${statusColor[mission.status] || 'space-300'}/15 text-${statusColor[mission.status] || 'space-300'} font-medium`}>
                    {mission.status}
                  </span>
                </div>
                <p className="text-xs text-space-300 mt-1">{mission.description}</p>
                <div className="flex flex-wrap gap-3 mt-3">
                  <span className="text-[11px] text-space-400 flex items-center gap-1"><Calendar className="w-3 h-3" /> {mission.year}</span>
                  <span className="text-[11px] text-space-400 flex items-center gap-1"><MapPin className="w-3 h-3" /> {mission.destination}</span>
                  {mission.crew > 0 && (
                    <span className="text-[11px] text-space-400 flex items-center gap-1"><Users className="w-3 h-3" /> {mission.crew} crew</span>
                  )}
                  <span className="text-[11px] text-space-400">{mission.agency}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
