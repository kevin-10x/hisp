import { useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, Award, Clock, Star, CheckCircle2, Play } from 'lucide-react'

interface Course {
  id: string
  title: string
  description: string
  category: string
  lessons: number
  duration: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  rating: number
  students: number
  progress: number
  color: string
  modules: { title: string; completed: boolean }[]
}

const courses: Course[] = [
  {
    id: 'astro-101', title: 'Introduction to Astronomy', description: 'The fundamentals of observing and understanding the night sky.',
    category: 'Astronomy', lessons: 12, duration: '6 hours', level: 'Beginner', rating: 4.8, students: 12400, progress: 40, color: 'nebula-purple',
    modules: [
      { title: 'The Night Sky', completed: true },
      { title: 'Stars and Constellations', completed: true },
      { title: 'The Solar System', completed: true },
      { title: 'Telescopes and Observation', completed: false },
      { title: 'Deep Sky Objects', completed: false },
    ],
  },
  {
    id: 'physics-space', title: 'Space Physics', description: 'Understanding the physics governing celestial bodies and宇宙 phenomena.',
    category: 'Physics', lessons: 15, duration: '8 hours', level: 'Intermediate', rating: 4.7, students: 8300, progress: 20, color: 'aurora-cyan',
    modules: [
      { title: 'Gravity and Orbits', completed: true },
      { title: 'Electromagnetic Radiation', completed: false },
      { title: 'Plasma Physics', completed: false },
      { title: 'Relativity Basics', completed: false },
    ],
  },
  {
    id: 'rocket-science', title: 'Rocket Science 101', description: 'How rockets work — from chemical propulsion to orbital mechanics.',
    category: 'Engineering', lessons: 10, duration: '5 hours', level: 'Beginner', rating: 4.9, students: 15600, progress: 0, color: 'solar-orange',
    modules: [
      { title: 'Principles of Propulsion', completed: false },
      { title: 'Rocket Equation', completed: false },
      { title: 'Orbital Mechanics', completed: false },
    ],
  },
  {
    id: 'cosmology', title: 'Cosmology: The Universe', description: 'From the Big Bang to dark energy — the story of our universe.',
    category: 'Cosmology', lessons: 18, duration: '10 hours', level: 'Advanced', rating: 4.6, students: 5200, progress: 65, color: 'nebula-pink',
    modules: [
      { title: 'The Big Bang', completed: true },
      { title: 'Cosmic Microwave Background', completed: true },
      { title: 'Dark Matter', completed: true },
      { title: 'Dark Energy', completed: false },
      { title: 'Multiverse Theories', completed: false },
    ],
  },
  {
    id: 'ai-space', title: 'AI in Space Exploration', description: 'How artificial intelligence is transforming space science and exploration.',
    category: 'AI', lessons: 8, duration: '4 hours', level: 'Intermediate', rating: 4.5, students: 7100, progress: 0, color: 'aurora-green',
    modules: [
      { title: 'AI for Mission Planning', completed: false },
      { title: 'Machine Learning for Exoplanets', completed: false },
      { title: 'Autonomous Rovers', completed: false },
    ],
  },
  {
    id: 'satellite-tech', title: 'Satellite Technology', description: 'How satellites are designed, launched, and operated in orbit.',
    category: 'Technology', lessons: 14, duration: '7 hours', level: 'Intermediate', rating: 4.7, students: 6400, progress: 10, color: 'aurora-cyan',
    modules: [
      { title: 'Satellite Orbits', completed: true },
      { title: 'Communication Systems', completed: false },
      { title: 'Remote Sensing', completed: false },
    ],
  },
]

export default function Education() {
  const [activeTab, setActiveTab] = useState<'courses' | 'progress'>('courses')
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [categoryFilter, setCategoryFilter] = useState('All')

  const categories = ['All', ...new Set(courses.map(c => c.category))]
  const filtered = categoryFilter === 'All' ? courses : courses.filter(c => c.category === categoryFilter)
  const totalProgress = Math.round(courses.reduce((acc, c) => acc + c.progress, 0) / courses.length)

  const levelColor: Record<string, string> = { Beginner: 'aurora-green', Intermediate: 'solar-yellow', Advanced: 'danger-red' }

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-white">🌠 Education Platform</h1>
        <p className="text-space-300 text-sm mt-1">Learn astronomy, physics, rocket science, and more</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Total Courses</p>
          <p className="text-2xl font-display font-bold text-white mt-1">{courses.length}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Your Progress</p>
          <p className="text-2xl font-display font-bold text-nebula-purple mt-1">{totalProgress}%</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Certificates</p>
          <p className="text-2xl font-display font-bold text-solar-yellow mt-1">0</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-space-300 uppercase tracking-wider">Total Learners</p>
          <p className="text-2xl font-display font-bold text-aurora-green mt-1">{(courses.reduce((a, c) => a + c.students, 0) / 1000).toFixed(1)}k</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button onClick={() => setActiveTab('courses')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'courses' ? 'bg-nebula-purple text-white' : 'glass text-space-300 hover:text-white'}`}>
          <BookOpen className="w-4 h-4 inline mr-1" /> All Courses
        </button>
        <button onClick={() => setActiveTab('progress')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'progress' ? 'bg-nebula-purple text-white' : 'glass text-space-300 hover:text-white'}`}>
          <Award className="w-4 h-4 inline mr-1" /> My Progress
        </button>
      </div>

      {activeTab === 'courses' && (
        <>
          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button key={cat} onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${categoryFilter === cat ? 'bg-nebula-purple/20 text-nebula-purple border border-nebula-purple/30' : 'glass text-space-400 hover:text-white'}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((course) => (
              <motion.div key={course.id} whileHover={{ scale: 1.02, y: -4 }}
                onClick={() => setSelectedCourse(course)}
                className="glass rounded-2xl p-5 cursor-pointer group hover:border-space-400/30 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full bg-${levelColor[course.level]}/15 text-${levelColor[course.level]} font-medium`}>
                    {course.level}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-solar-yellow fill-solar-yellow" />
                    <span className="text-xs text-white">{course.rating}</span>
                  </div>
                </div>
                <h3 className="font-display font-semibold text-white mb-1 group-hover:text-gradient">{course.title}</h3>
                <p className="text-xs text-space-300 mb-3 line-clamp-2">{course.description}</p>
                <div className="flex items-center gap-3 text-[11px] text-space-400 mb-3">
                  <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {course.lessons} lessons</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.duration}</span>
                </div>
                {course.progress > 0 && (
                  <div>
                    <div className="flex justify-between text-[10px] text-space-400 mb-1">
                      <span>Progress</span><span>{course.progress}%</span>
                    </div>
                    <div className="h-1.5 bg-space-700 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${course.progress}%` }}
                        className={`h-full rounded-full bg-gradient-to-r from-${course.color} to-aurora-cyan`} />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'progress' && (
        <div className="space-y-4">
          {courses.filter(c => c.progress > 0).map(course => (
            <div key={course.id} className="glass rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-display font-semibold text-white">{course.title}</h3>
                  <p className="text-xs text-space-400">{course.lessons} lessons • {course.duration}</p>
                </div>
                <span className="text-lg font-display font-bold text-nebula-purple">{course.progress}%</span>
              </div>
              <div className="h-2 bg-space-700 rounded-full overflow-hidden mb-3">
                <motion.div initial={{ width: 0 }} animate={{ width: `${course.progress}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-nebula-purple to-aurora-cyan" />
              </div>
              <div className="space-y-1.5">
                {course.modules.map((mod, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    {mod.completed
                      ? <CheckCircle2 className="w-4 h-4 text-aurora-green flex-shrink-0" />
                      : <Play className="w-4 h-4 text-space-500 flex-shrink-0" />
                    }
                    <span className={mod.completed ? 'text-space-300 line-through' : 'text-white'}>{mod.title}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {courses.filter(c => c.progress > 0).length === 0 && (
            <div className="glass rounded-2xl p-12 text-center">
              <GraduationCap className="w-16 h-16 text-space-500 mx-auto mb-4" />
              <p className="text-space-300">Start a course to track your progress here</p>
            </div>
          )}
        </div>
      )}

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setSelectedCourse(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="glass rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full bg-${levelColor[selectedCourse.level]}/15 text-${levelColor[selectedCourse.level]} font-medium`}>
                  {selectedCourse.level}
                </span>
                <h2 className="text-xl font-display font-bold text-white mt-2">{selectedCourse.title}</h2>
              </div>
              <button onClick={() => setSelectedCourse(null)} className="text-space-400 hover:text-white text-2xl">&times;</button>
            </div>
            <p className="text-sm text-space-300 mb-4">{selectedCourse.description}</p>
            <div className="flex gap-4 text-sm text-space-400 mb-4">
              <span>📚 {selectedCourse.lessons} lessons</span>
              <span>⏱ {selectedCourse.duration}</span>
              <span>👥 {selectedCourse.students.toLocaleString()} students</span>
            </div>
            <h4 className="font-display font-semibold text-white text-sm mb-3">Course Modules</h4>
            <div className="space-y-2">
              {selectedCourse.modules.map((mod, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-space-800/50">
                  {mod.completed
                    ? <CheckCircle2 className="w-4 h-4 text-aurora-green" />
                    : <div className="w-4 h-4 rounded-full border-2 border-space-500" />
                  }
                  <span className={`text-sm ${mod.completed ? 'text-space-400' : 'text-white'}`}>{mod.title}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-3 rounded-xl bg-nebula-purple text-white font-medium hover:bg-nebula-purple/80 transition-colors">
              {selectedCourse.progress > 0 ? 'Continue Learning' : 'Start Course'}
            </button>
          </motion.div>
        </div>
      )}
    </div>
  )
}
