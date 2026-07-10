import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Download, RefreshCw, Maximize2 } from 'lucide-react'
import { epicApi, getEpicImageUrl } from '../services/nasaApi'
import type { EpicImage } from '../types'
import { LoadingSpinner, ErrorMessage, SectionHeader } from '../components/UI'

export default function EarthViewer() {
  const [images, setImages] = useState<EpicImage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [imageType, setImageType] = useState<'natural' | 'enhanced'>('natural')
  const [selectedImage, setSelectedImage] = useState<EpicImage | null>(null)

  const loadImages = () => {
    setLoading(true)
    setError(null)
    const fetcher = imageType === 'natural' ? epicApi.getNatural : epicApi.getEnhanced
    fetcher()
      .then((data) => {
        setImages(data)
        if (data.length > 0) setSelectedImage(data[0])
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { loadImages() }, [imageType])

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-white">🌍 Earth Satellite Viewer</h1>
          <p className="text-space-300 text-sm mt-1">Daily images of Earth from the DSCOVR satellite at L1</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setImageType(imageType === 'natural' ? 'enhanced' : 'natural')}
            className="px-4 py-2 rounded-lg glass text-sm text-space-300 hover:text-white transition-colors">
            {imageType === 'natural' ? 'Enhanced' : 'Natural'}
          </button>
          <button onClick={loadImages} className="p-2 rounded-lg glass text-space-300 hover:text-white transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {loading && <LoadingSpinner text="Fetching Earth images from EPIC..." />}
      {error && <ErrorMessage message={error} onRetry={loadImages} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Image */}
          <div className="lg:col-span-3">
            {selectedImage && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl overflow-hidden">
                <div className="aspect-square bg-space-800 relative group">
                  <img
                    src={getEpicImageUrl(selectedImage, imageType)}
                    alt={selectedImage.caption}
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a href={getEpicImageUrl(selectedImage, imageType)} download target="_blank"
                      className="p-2 rounded-lg glass text-white hover:bg-space-600/50 transition-colors">
                      <Download className="w-4 h-4" />
                    </a>
                    <button className="p-2 rounded-lg glass text-white hover:bg-space-600/50 transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-white">{selectedImage.caption}</p>
                  <div className="flex gap-4 mt-2 text-xs text-space-400">
                    <span>📍 {selectedImage.centroid_coordinates.lat.toFixed(2)}°, {selectedImage.centroid_coordinates.lon.toFixed(2)}°</span>
                    <span>🕐 {new Date(selectedImage.date).toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Thumbnail Grid */}
          <div className="lg:col-span-1 space-y-3">
            <SectionHeader title="Recent Images" subtitle={`${images.length} available`} />
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
              {images.map((img) => (
                <motion.div key={img.identifier}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedImage(img)}
                  className={`glass rounded-xl overflow-hidden cursor-pointer transition-all ${selectedImage?.identifier === img.identifier ? 'border-nebula-purple/50' : ''}`}>
                  <div className="aspect-video bg-space-800">
                    <img src={getEpicImageUrl(img, imageType)} alt={img.caption}
                      className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="p-2">
                    <p className="text-[10px] text-space-400">{new Date(img.date).toLocaleTimeString()}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
