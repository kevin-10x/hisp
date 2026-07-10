import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Download, Share2, ChevronLeft, ChevronRight, Info, Sparkles } from 'lucide-react'
import { apodApi, getApodImageUrl } from '../services/nasaApi'
import type { ApodData } from '../types'
import { LoadingSpinner, ErrorMessage } from '../components/UI'

export default function Apod() {
  const [apod, setApod] = useState<ApodData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date(); return d.toISOString().split('T')[0]
  })
  const [showExplanation, setShowExplanation] = useState(false)

  const loadApod = (date: string) => {
    setLoading(true)
    setError(null)
    apodApi.getByDate(date)
      .then(setApod)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { loadApod(selectedDate) }, [selectedDate])

  const changeDate = (offset: number) => {
    const d = new Date(selectedDate)
    d.setDate(d.getDate() + offset)
    if (d <= new Date()) {
      setSelectedDate(d.toISOString().split('T')[0])
    }
  }

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">🌌 Astronomy Picture of the Day</h1>
          <p className="text-space-300 text-sm mt-1">Discover the cosmos — each day a different image or photograph of our fascinating universe</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => changeDate(-1)} className="p-2 rounded-lg glass hover:bg-space-600/50 text-space-300 hover:text-white transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <input
            type="date"
            value={selectedDate}
            max={new Date().toISOString().split('T')[0]}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-space-800 border border-space-600/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-nebula-purple/50"
          />
          <button onClick={() => changeDate(1)} disabled={selectedDate >= new Date().toISOString().split('T')[0]}
            className="p-2 rounded-lg glass hover:bg-space-600/50 text-space-300 hover:text-white transition-colors disabled:opacity-30">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {loading && <LoadingSpinner text="Loading today's picture..." />}
      {error && <ErrorMessage message={error} onRetry={() => loadApod(selectedDate)} />}

      {apod && !loading && !error && (
        <div className="space-y-6">
          {/* Image */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative rounded-2xl overflow-hidden bg-space-800">
            {apod.media_type === 'image' ? (
              <img src={getApodImageUrl(apod)} alt={apod.title} className="w-full max-h-[70vh] object-contain" />
            ) : (
              <iframe src={apod.url} className="w-full aspect-video" title={apod.title} />
            )}
          </motion.div>

          {/* Info Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-display font-bold text-white">{apod.title}</h2>
                <div className="flex items-center gap-3 mt-2">
                  <span className="flex items-center gap-1 text-sm text-space-300">
                    <Calendar className="w-4 h-4" /> {new Date(apod.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                  {apod.copyright && (
                    <span className="text-sm text-space-400">© {apod.copyright}</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {apod.hdurl && (
                  <a href={apod.hdurl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-nebula-purple/15 text-nebula-purple text-sm font-medium hover:bg-nebula-purple/25 transition-colors">
                    <Download className="w-4 h-4" /> HD
                  </a>
                )}
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg glass text-space-300 text-sm hover:text-white transition-colors">
                  <Share2 className="w-4 h-4" /> Share
                </button>
              </div>
            </div>

            {/* AI Explanation Toggle */}
            <div className="flex gap-2">
              <button
                onClick={() => setShowExplanation(false)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${!showExplanation ? 'bg-nebula-purple text-white' : 'glass text-space-300 hover:text-white'}`}
              >
                <Info className="w-4 h-4 inline mr-1" /> Full Explanation
              </button>
              <button
                onClick={() => setShowExplanation(true)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${showExplanation ? 'bg-aurora-cyan text-white' : 'glass text-space-300 hover:text-white'}`}
              >
                <Sparkles className="w-4 h-4 inline mr-1" /> AI Summary
              </button>
            </div>

            {showExplanation ? (
              <div className="bg-aurora-cyan/5 border border-aurora-cyan/20 rounded-xl p-4">
                <p className="text-sm text-space-200 leading-relaxed">
                  <strong className="text-aurora-cyan">AI Explanation:</strong> This image shows {apod.title.toLowerCase()}. {apod.explanation.slice(0, 300)}...
                </p>
              </div>
            ) : (
              <p className="text-sm text-space-200 leading-relaxed">{apod.explanation}</p>
            )}
          </motion.div>
        </div>
      )}
    </div>
  )
}
