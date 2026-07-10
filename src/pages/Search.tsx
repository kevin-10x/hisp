import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, Calendar } from 'lucide-react'
import { imageSearchApi, apodApi, neoApi } from '../services/nasaApi'
import type { NasaImageItem, ApodData, NeoObject } from '../types'
import { LoadingSpinner } from '../components/UI'
import { useNavigate } from 'react-router-dom'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const navigate = useNavigate()

  const [imageResults, setImageResults] = useState<NasaImageItem[]>([])
  const [apodResults, setApodResults] = useState<ApodData[]>([])
  const [neoResults, setNeoResults] = useState<NeoObject[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'all' | 'images' | 'apod' | 'asteroids'>('all')

  useEffect(() => {
    if (!query) return
    setLoading(true)

    Promise.allSettled([
      imageSearchApi.search(query).then(d => d.collection.items.map((item: { data: NasaImageItem[] }) => item.data[0]).filter(Boolean)),
      apodApi.getRange(
        new Date(Date.now() - 365 * 86400000).toISOString().split('T')[0],
        new Date().toISOString().split('T')[0]
      ).then((items: unknown) => (items as ApodData[]).filter(a => a.title.toLowerCase().includes(query.toLowerCase()) || a.explanation.toLowerCase().includes(query.toLowerCase()))),
      neoApi.getFeed(new Date().toISOString().split('T')[0]).then(d => {
        const all = Object.values(d.near_earth_objects).flat()
        return all.filter(a => a.name.toLowerCase().includes(query.toLowerCase()))
      }),
    ]).then(([img, apod, neo]) => {
      if (img.status === 'fulfilled') setImageResults(img.value)
      if (apod.status === 'fulfilled') setApodResults(apod.value)
      if (neo.status === 'fulfilled') setNeoResults(neo.value)
    }).finally(() => setLoading(false))
  }, [query])

  const totalResults = imageResults.length + apodResults.length + neoResults.length

  const tabs = [
    { id: 'all' as const, label: 'All', count: totalResults },
    { id: 'images' as const, label: 'Images', count: imageResults.length },
    { id: 'apod' as const, label: 'APOD', count: apodResults.length },
    { id: 'asteroids' as const, label: 'Asteroids', count: neoResults.length },
  ]

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-white">
          Search Results for "<span className="text-gradient">{query}</span>"
        </h1>
        <p className="text-space-300 text-sm mt-1">{totalResults} results found across NASA data</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id ? 'bg-nebula-purple text-white' : 'glass text-space-300 hover:text-white'}`}>
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {loading && <LoadingSpinner text="Searching the cosmos..." />}

      {!loading && totalResults === 0 && (
        <div className="glass rounded-2xl p-12 text-center">
          <Search className="w-16 h-16 text-space-500 mx-auto mb-4" />
          <p className="text-space-300">No results found for "{query}"</p>
          <p className="text-sm text-space-400 mt-2">Try searching for Mars, black holes, ISS, or Artemis</p>
        </div>
      )}

      {!loading && (
        <>
          {/* Image Results */}
          {(activeTab === 'all' || activeTab === 'images') && imageResults.length > 0 && (
            <section>
              <h3 className="font-display font-semibold text-white mb-3">🖼️ NASA Images ({imageResults.length})</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {imageResults.slice(0, 12).map((item, i) => (
                  <div key={i} className="glass rounded-xl overflow-hidden cursor-pointer hover:border-space-400/30 transition-all">
                    <div className="aspect-video bg-space-800">
                      <img src={`https://images-assets.nasa.gov/image/${item.nasa_id}/${item.nasa_id}~thumb.jpg`}
                        alt={item.title} className="w-full h-full object-cover" loading="lazy"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                    </div>
                    <div className="p-2">
                      <p className="text-xs text-white truncate">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* APOD Results */}
          {(activeTab === 'all' || activeTab === 'apod') && apodResults.length > 0 && (
            <section>
              <h3 className="font-display font-semibold text-white mb-3">🌌 Astronomy Pictures ({apodResults.length})</h3>
              <div className="space-y-3">
                {apodResults.slice(0, 5).map((apod, i) => (
                  <div key={i} onClick={() => navigate('/apod')}
                    className="glass rounded-xl p-4 cursor-pointer hover:border-space-400/30 transition-all flex gap-4">
                    {apod.media_type === 'image' && (
                      <img src={apod.url} alt={apod.title} className="w-24 h-24 rounded-lg object-cover flex-shrink-0" />
                    )}
                    <div>
                      <h4 className="font-medium text-white text-sm">{apod.title}</h4>
                      <p className="text-xs text-space-400 flex items-center gap-1 mt-1">
                        <Calendar className="w-3 h-3" /> {apod.date}
                      </p>
                      <p className="text-xs text-space-300 mt-1 line-clamp-2">{apod.explanation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Neo Results */}
          {(activeTab === 'all' || activeTab === 'asteroids') && neoResults.length > 0 && (
            <section>
              <h3 className="font-display font-semibold text-white mb-3">☄️ Asteroids ({neoResults.length})</h3>
              <div className="space-y-2">
                {neoResults.slice(0, 10).map((neo) => (
                  <div key={neo.id} onClick={() => navigate('/asteroids')}
                    className="glass rounded-xl p-4 cursor-pointer hover:border-space-400/30 transition-all">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-white text-sm">{neo.name}</h4>
                        <p className="text-xs text-space-400">Magnitude: {neo.absolute_magnitude_h} | Diameter: {(neo.estimated_diameter.kilometers.estimated_diameter_max * 1000).toFixed(0)}m</p>
                      </div>
                      {neo.is_potentially_hazardous_asteroid && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-danger-red/15 text-danger-red font-medium">Hazardous</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}
