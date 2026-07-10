import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Rocket } from 'lucide-react'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-center min-h-[80vh] p-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="text-8xl font-display font-bold text-gradient mb-4">404</div>
        <h1 className="text-2xl font-display font-bold text-white mb-2">Lost in Space</h1>
        <p className="text-space-300 mb-8 max-w-md mx-auto">
          The page you're looking for has drifted beyond the edge of the known universe.
        </p>
        <div className="flex justify-center gap-3">
          <button onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-nebula-purple text-white font-medium hover:bg-nebula-purple/80 transition-colors">
            <Home className="w-4 h-4" /> Go Home
          </button>
          <button onClick={() => navigate('/apod')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-space-300 hover:text-white transition-colors">
            <Rocket className="w-4 h-4" /> Explore
          </button>
        </div>
      </motion.div>
    </div>
  )
}
