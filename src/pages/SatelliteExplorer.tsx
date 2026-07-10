import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Search, Download, Calendar } from 'lucide-react'
import { imageSearchApi } from '../services/nasaApi'
import type { NasaImageItem } from '../types'
import { LoadingSpinner, ErrorMessage } from '../components/UI'

const presetSearches = ['Sentinel', 'Landsat', 'MODIS', 'Earth observation', 'Aqua satellite', 'Terra satellite']

export default function SatelliteExplorer() {
  const [results, setResults] = useState<NasaImageItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('satellite earth')
  const [selectedImage, setSelectedImage] = useState<NasaImageItem | null>(null)
  const [totalHits, setTotalHits] = useState(0)

  const search = (q: string) => {
    if (!q.trim()) return
    setLoading(true)
    setError(null)
    setQuery(q)
    imageSearchApi.search(q)
      .then((data) => {
        setResults(data.collection.items.map((item: { data: NasaImageItem[] }) => item.data[0]).filter(Boolean))
        setTotalHits(data.collection.metadata.total_hits)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { search(query) }, [])

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-white">🛰️ Satellite Explorer</h1>
        <p className="text-space-300 text-sm mt-1">Search NASA's satellite imagery and Earth observation archive</p>
      </div>

      {/* Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-space-400" />
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && search(query)}
            placeholder="Search satellite imagery..."
            className="w-full bg-space-800/50 border border-space-600/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-space-400 focus:outline-none focus:border-nebula-purple/50" />
        </div>
        <button onClick={() => search(query)}
          className="px-6 py-2.5 rounded-xl bg-nebula-purple text-white text-sm font-medium hover:bg-nebula-purple/80 transition-colors">
          Search
        </button>
      </div>

      {/* Preset Searches */}
      <div className="flex gap-2 flex-wrap">
        {presetSearches.map(p => (
          <button key={p} onClick={() => search(p)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${query.toLowerCase() === p.toLowerCase() ? 'bg-nebula-purple/20 text-nebula-purple border border-nebula-purple/30' : 'glass text-space-400 hover:text-white'}`}>
            {p}
          </button>
        ))}
      </div>

      {totalHits > 0 && !loading && (
        <p className="text-xs text-space-400">{totalHits.toLocaleString()} results found</p>
      )}

      {loading && <LoadingSpinner text="Searching NASA image archive..." />}
      {error && <ErrorMessage message={error} onRetry={() => search(query)} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {results.map((item, i) => (
            <motion.div key={`${item.nasa_id}-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedImage(item)}
              className="glass rounded-xl overflow-hidden cursor-pointer group hover:border-space-400/30 transition-all">
              <div className="aspect-video bg-space-800">
                <img
                  src={`https://images-assets.nasa.gov/image/${item.nasa_id}/${item.nasa_id}~thumb.jpg`}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><rect fill="%230f0f2a" width="200" height="100"/><text x="50%" y="50%" fill="%237a7aaa" font-size="12" text-anchor="middle" dy=".3em">No Preview</text></svg>'
                  }}
                />
              </div>
              <div className="p-3">
                <h3 className="text-sm font-medium text-white truncate">{item.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-space-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {item.date_created ? new Date(item.date_created).getFullYear() : 'N/A'}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-space-600/50 text-space-300 uppercase">{item.media_type}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="glass rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-lg font-display font-bold text-white pr-8">{selectedImage.title}</h2>
              <button onClick={() => setSelectedImage(null)} className="text-space-400 hover:text-white text-2xl">&times;</button>
            </div>
            <img
              src={`https://images-assets.nasa.gov/image/${selectedImage.nasa_id}/${selectedImage.nasa_id}~large.jpg`}
              alt={selectedImage.title}
              className="w-full rounded-xl mb-4"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://images-assets.nasa.gov/image/${selectedImage.nasa_id}/${selectedImage.nasa_id}~medium.jpg`
              }}
            />
            <p className="text-sm text-space-200 leading-relaxed">{selectedImage.description}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {selectedImage.keywords?.slice(0, 8).map((kw, i) => (
                <span key={i} className="text-[10px] px-2 py-1 rounded-lg bg-space-600/50 text-space-300">{kw}</span>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <a href={`https://images-assets.nasa.gov/image/${selectedImage.nasa_id}/${selectedImage.nasa_id}~orig.jpg`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-nebula-purple/15 text-nebula-purple text-sm font-medium hover:bg-nebula-purple/25 transition-colors">
                <Download className="w-4 h-4" /> Full Resolution
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
