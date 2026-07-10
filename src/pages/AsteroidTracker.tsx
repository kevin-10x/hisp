import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Search, Filter, ArrowRight, TrendingUp, Globe2 } from 'lucide-react'
import { neoApi } from '../services/nasaApi'
import type { NeoObject } from '../types'
import { LoadingSpinner, ErrorMessage } from '../components/UI'

function getHazardColor(hazardous: boolean, diameterMax: number): string {
  if (!hazardous) return 'aurora-green'
  if (diameterMax > 1000) return 'danger-red'
  if (diameterMax > 140) return 'solar-orange'
  return 'solar-yellow'
}

function getHazardLabel(hazardous: boolean, diameterMax: number): string {
  if (!hazardous) return 'Safe'
  if (diameterMax > 1000) return 'Critical'
  if (diameterMax > 140) return 'High Risk'
  return 'Moderate'
}

export default function AsteroidTracker() {
  const [asteroids, setAsteroids] = useState<NeoObject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0])
  const [search, setSearch] = useState('')
  const [filterHazardous, setFilterHazardous] = useState(false)
  const [selectedAsteroid, setSelectedAsteroid] = useState<NeoObject | null>(null)

  const loadAsteroids = (date: string) => {
    setLoading(true)
    setError(null)
    neoApi.getFeed(date)
      .then((data) => {
        const all = Object.values(data.near_earth_objects).flat()
        setAsteroids(all)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { loadAsteroids(selectedDate) }, [selectedDate])

  const filtered = asteroids.filter((a) => {
    if (filterHazardous && !a.is_potentially_hazardous_asteroid) return false
    if (search && !a.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const hazardousCount = asteroids.filter((a) => a.is_potentially_hazardous_asteroid).length

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">☄️ Asteroid Tracker</h1>
          <p className="text-space-300 text-sm mt-1">Near-Earth Objects passing by our planet</p>
        </div>
        <div className="flex items-center gap-2">
          <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-space-800 border border-space-600/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-nebula-purple/50" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Total Asteroids</p>
          <p className="text-2xl font-display font-bold text-white mt-1">{asteroids.length}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Hazardous</p>
          <p className="text-2xl font-display font-bold text-danger-red mt-1">{hazardousCount}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Safe</p>
          <p className="text-2xl font-display font-bold text-aurora-green mt-1">{asteroids.length - hazardousCount}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Max Diameter</p>
          <p className="text-2xl font-display font-bold text-solar-orange mt-1">
            {asteroids.length > 0
              ? Math.max(...asteroids.map(a => a.estimated_diameter.kilometers.estimated_diameter_max)).toFixed(3)
              : '0'} km
          </p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-space-400" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search asteroids..."
            className="w-full bg-space-800/50 border border-space-600/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-space-400 focus:outline-none focus:border-nebula-purple/50" />
        </div>
        <button onClick={() => setFilterHazardous(!filterHazardous)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${filterHazardous ? 'bg-danger-red/15 text-danger-red border border-danger-red/30' : 'glass text-space-300 hover:text-white'}`}>
          <Filter className="w-4 h-4" /> Hazardous Only
        </button>
      </div>

      {loading && <LoadingSpinner text="Scanning near-Earth objects..." />}
      {error && <ErrorMessage message={error} onRetry={() => loadAsteroids(selectedDate)} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Asteroid List */}
          <div className="lg:col-span-2 space-y-3">
            {filtered.length === 0 && (
              <div className="glass rounded-xl p-8 text-center">
                <Globe2 className="w-12 h-12 text-space-400 mx-auto mb-3" />
                <p className="text-space-300">No asteroids found matching your criteria</p>
              </div>
            )}
            {filtered.map((asteroid) => {
              const color = getHazardColor(asteroid.is_potentially_hazardous_asteroid, asteroid.estimated_diameter.kilometers.estimated_diameter_max)
              const approach = asteroid.close_approach_data[0]
              return (
                <motion.div key={asteroid.id}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setSelectedAsteroid(asteroid)}
                  className={`glass rounded-xl p-4 cursor-pointer hover:border-${color}/30 transition-all ${selectedAsteroid?.id === asteroid.id ? `border-${color}/50` : ''}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-semibold text-white text-sm truncate">{asteroid.name}</h3>
                        {asteroid.is_potentially_hazardous_asteroid && (
                          <AlertTriangle className="w-4 h-4 text-danger-red flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full bg-${color}/15 text-${color} font-medium`}>
                          {getHazardLabel(asteroid.is_potentially_hazardous_asteroid, asteroid.estimated_diameter.kilometers.estimated_diameter_max)}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-space-600/50 text-space-300">
                          ∅ {asteroid.estimated_diameter.kilometers.estimated_diameter_min.toFixed(4)} - {asteroid.estimated_diameter.kilometers.estimated_diameter_max.toFixed(4)} km
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-space-400 flex-shrink-0 mt-1" />
                  </div>
                  {approach && (
                    <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-space-400">Distance</span>
                        <p className="text-white font-medium">{parseFloat(approach.miss_distance.kilometers).toLocaleString(undefined, { maximumFractionDigits: 0 })} km</p>
                      </div>
                      <div>
                        <span className="text-space-400">Speed</span>
                        <p className="text-white font-medium">{parseFloat(approach.relative_velocity.kilometers_per_hour).toLocaleString()} km/h</p>
                      </div>
                      <div>
                        <span className="text-space-400">Approach</span>
                        <p className="text-white font-medium">{approach.close_approach_date}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-1">
            {selectedAsteroid ? (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass rounded-2xl p-6 sticky top-4 space-y-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-white">{selectedAsteroid.name}</h3>
                  <p className="text-xs text-space-400 mt-1">ID: {selectedAsteroid.id}</p>
                </div>
                <div className={`p-3 rounded-xl bg-${getHazardColor(selectedAsteroid.is_potentially_hazardous_asteroid, selectedAsteroid.estimated_diameter.kilometers.estimated_diameter_max)}/10 border border-${getHazardColor(selectedAsteroid.is_potentially_hazardous_asteroid, selectedAsteroid.estimated_diameter.kilometers.estimated_diameter_max)}/20`}>
                  <div className="flex items-center gap-2">
                    {selectedAsteroid.is_potentially_hazardous_asteroid && <AlertTriangle className="w-5 h-5 text-danger-red" />}
                    <span className="font-medium text-white text-sm">
                      {getHazardLabel(selectedAsteroid.is_potentially_hazardous_asteroid, selectedAsteroid.estimated_diameter.kilometers.estimated_diameter_max)}
                    </span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-space-300">Absolute Magnitude</span>
                    <span className="text-white font-mono">{selectedAsteroid.absolute_magnitude_h}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-space-300">Diameter</span>
                    <span className="text-white font-mono">
                      {(selectedAsteroid.estimated_diameter.kilometers.estimated_diameter_min * 1000).toFixed(0)} - {(selectedAsteroid.estimated_diameter.kilometers.estimated_diameter_max * 1000).toFixed(0)} m
                    </span>
                  </div>
                  {selectedAsteroid.close_approach_data[0] && (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-space-300">Miss Distance</span>
                        <span className="text-white font-mono">{parseFloat(selectedAsteroid.close_approach_data[0].miss_distance.astronomical).toFixed(4)} AU</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-space-300">Velocity</span>
                        <span className="text-white font-mono">{parseFloat(selectedAsteroid.close_approach_data[0].relative_velocity.kilometers_per_hour).toLocaleString()} km/h</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-space-300">Orbiting</span>
                        <span className="text-white font-mono">{selectedAsteroid.close_approach_data[0].orbiting_body}</span>
                      </div>
                    </>
                  )}
                  {selectedAsteroid.orbital_data && (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-space-300">Orbit Period</span>
                        <span className="text-white font-mono">{parseFloat(selectedAsteroid.orbital_data.orbital_period).toFixed(1)} days</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-space-300">Eccentricity</span>
                        <span className="text-white font-mono">{parseFloat(selectedAsteroid.orbital_data.eccentricity).toFixed(4)}</span>
                      </div>
                    </>
                  )}
                </div>
                <a href={selectedAsteroid.nasa_jpl_url} target="_blank" rel="noopener noreferrer"
                  className="block text-center py-2.5 rounded-xl bg-nebula-purple/15 text-nebula-purple text-sm font-medium hover:bg-nebula-purple/25 transition-colors">
                  View on JPL <TrendingUp className="w-4 h-4 inline ml-1" />
                </a>
              </motion.div>
            ) : (
              <div className="glass rounded-2xl p-8 text-center sticky top-4">
                <Globe2 className="w-12 h-12 text-space-500 mx-auto mb-3" />
                <p className="text-space-400 text-sm">Select an asteroid to view details</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
