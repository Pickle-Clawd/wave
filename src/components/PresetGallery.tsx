'use client'

import { motion } from 'framer-motion'
import { oceanPresets } from '@/lib/presets'
import { GradientConfig } from '@/types/gradient'
import { generateGradientCSS } from '@/lib/gradient-utils'
import { Sparkles } from 'lucide-react'

interface PresetGalleryProps {
  onSelect: (config: GradientConfig) => void
  currentPresetId?: string
}

export default function PresetGallery({ onSelect, currentPresetId }: PresetGalleryProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles size={16} className="text-ocean-400" />
        <h3 className="text-sm font-medium text-slate-300">Ocean Presets</h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {oceanPresets.map((preset, index) => (
          <motion.button
            key={preset.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(preset.config)}
            className={`group relative overflow-hidden rounded-xl border transition-all ${
              currentPresetId === preset.id
                ? 'border-ocean-500 ring-2 ring-ocean-500/30'
                : 'border-white/10 hover:border-white/20'
            }`}
          >
            {/* Gradient Preview */}
            <div
              className="aspect-[4/3] animate-gradient"
              style={{
                background: generateGradientCSS(preset.config),
                '--animation-duration': `${preset.config.animationSpeed}s`,
              } as React.CSSProperties}
            />

            {/* Label Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-xs font-medium text-white truncate">{preset.name}</p>
              <p className="text-[10px] text-white/60 truncate">{preset.description}</p>
            </div>

            {/* Hover effect */}
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>
        ))}
      </div>
    </div>
  )
}
