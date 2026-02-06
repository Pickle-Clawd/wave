'use client'

import { motion } from 'framer-motion'
import { Waves, Github } from 'lucide-react'

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between py-4"
    >
      <div className="flex items-center gap-3">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="p-2 bg-ocean-500/20 rounded-xl"
        >
          <Waves className="w-6 h-6 text-ocean-400" />
        </motion.div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">wave</h1>
          <p className="text-xs text-slate-500">Animated CSS Gradient Generator</p>
        </div>
      </div>

      <motion.a
        href="https://github.com/Pickle-Clawd/wave"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
      >
        <Github size={20} />
      </motion.a>
    </motion.header>
  )
}
