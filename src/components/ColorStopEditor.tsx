'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ColorStop } from '@/types/gradient'
import { Plus, X, GripVertical } from 'lucide-react'

interface ColorStopEditorProps {
  colorStops: ColorStop[]
  onChange: (colorStops: ColorStop[]) => void
  onAddStop: () => void
}

export default function ColorStopEditor({
  colorStops,
  onChange,
  onAddStop,
}: ColorStopEditorProps) {
  const updateStop = (id: string, updates: Partial<ColorStop>) => {
    onChange(
      colorStops.map((stop) =>
        stop.id === id ? { ...stop, ...updates } : stop
      )
    )
  }

  const removeStop = (id: string) => {
    if (colorStops.length > 2) {
      onChange(colorStops.filter((stop) => stop.id !== id))
    }
  }

  const sortedStops = [...colorStops].sort((a, b) => a.position - b.position)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-300">Color Stops</h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddStop}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ocean-400 bg-ocean-500/10 rounded-lg hover:bg-ocean-500/20 transition-colors"
        >
          <Plus size={14} />
          Add Stop
        </motion.button>
      </div>

      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {sortedStops.map((stop, index) => (
            <motion.div
              key={stop.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 p-3 bg-abyss-900/50 rounded-xl border border-white/5 group"
            >
              <GripVertical
                size={16}
                className="text-slate-500 cursor-grab active:cursor-grabbing"
              />

              <div className="relative">
                <input
                  type="color"
                  value={stop.color}
                  onChange={(e) => updateStop(stop.id, { color: e.target.value })}
                  className="w-10 h-10 rounded-lg cursor-pointer"
                />
                <div
                  className="absolute inset-0 rounded-lg pointer-events-none ring-2 ring-white/10"
                  style={{ backgroundColor: stop.color }}
                />
              </div>

              <div className="flex-1 space-y-1">
                <input
                  type="text"
                  value={stop.color}
                  onChange={(e) => updateStop(stop.id, { color: e.target.value })}
                  className="w-full px-2 py-1 text-xs font-mono bg-abyss-950 rounded border border-white/10 focus:border-ocean-500 focus:outline-none transition-colors"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={stop.position}
                    onChange={(e) =>
                      updateStop(stop.id, { position: parseInt(e.target.value) })
                    }
                    className="flex-1"
                  />
                  <span className="text-xs text-slate-400 w-10 text-right">
                    {stop.position}%
                  </span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => removeStop(stop.id)}
                disabled={colorStops.length <= 2}
                className="p-1.5 text-slate-500 hover:text-red-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <X size={16} />
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Visual gradient bar */}
      <div className="relative h-6 rounded-lg overflow-hidden border border-white/10">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${sortedStops
              .map((s) => `${s.color} ${s.position}%`)
              .join(', ')})`,
          }}
        />
        {/* Position markers */}
        {sortedStops.map((stop) => (
          <div
            key={stop.id}
            className="absolute top-0 w-0.5 h-full bg-white/50"
            style={{ left: `${stop.position}%` }}
          />
        ))}
      </div>
    </div>
  )
}
