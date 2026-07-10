import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: string | number
  icon?: ReactNode
  color?: string
  trend?: string
  onClick?: () => void
}

export function StatCard({ label, value, icon, color = 'nebula-purple', onClick }: StatCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      onClick={onClick}
      className={`glass rounded-2xl p-5 cursor-pointer hover:border-${color}/30 transition-all duration-300 group`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-space-300 text-xs font-medium uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-display font-bold text-white mt-1 group-hover:text-gradient">{value}</p>
        </div>
        {icon && (
          <div className={`w-10 h-10 rounded-xl bg-${color}/10 flex items-center justify-center text-${color} group-hover:scale-110 transition-transform`}>
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  action?: ReactNode
}

export function SectionHeader({ title, subtitle, action }: SectionHeaderProps) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <h2 className="text-xl font-display font-bold text-white">{title}</h2>
        {subtitle && <p className="text-sm text-space-300 mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

interface ModuleCardProps {
  title: string
  description: string
  icon: ReactNode
  color: string
  onClick: () => void
  badge?: string
}

export function ModuleCard({ title, description, icon, color, onClick, badge }: ModuleCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="glass rounded-2xl p-6 cursor-pointer group hover:border-space-400/30 transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl bg-${color}/15 flex items-center justify-center text-${color} flex-shrink-0 group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-display font-semibold text-white group-hover:text-gradient">{title}</h3>
            {badge && (
              <span className={`text-[10px] px-2 py-0.5 rounded-full bg-${color}/20 text-${color} font-medium`}>
                {badge}
              </span>
            )}
          </div>
          <p className="text-sm text-space-300 mt-1 line-clamp-2">{description}</p>
        </div>
      </div>
    </motion.div>
  )
}

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  text?: string
}

export function LoadingSpinner({ size = 'md', text }: LoadingSpinnerProps) {
  const sizeClasses = { sm: 'w-6 h-6', md: 'w-10 h-10', lg: 'w-16 h-16' }
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className={`${sizeClasses[size]} border-2 border-space-600 border-t-nebula-purple rounded-full animate-spin`} />
      {text && <p className="text-space-300 text-sm">{text}</p>}
    </div>
  )
}

export function ErrorMessage({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="w-16 h-16 rounded-full bg-danger-red/10 flex items-center justify-center">
        <span className="text-2xl">⚠️</span>
      </div>
      <p className="text-danger-red font-medium">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="px-4 py-2 rounded-lg bg-nebula-purple text-white text-sm hover:bg-nebula-purple/80 transition-colors">
          Try Again
        </button>
      )}
    </div>
  )
}
