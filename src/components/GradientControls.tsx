'use client'

import { motion } from 'framer-motion'
import { GradientConfig, GradientType, AnimationDirection } from '@/types/gradient'
import { Waves, Circle, Disc } from 'lucide-react'

interface GradientControlsProps {
  config: GradientConfig
  onChange: (config: Partial<GradientConfig>) => void
}

const gradientTypes: { type: GradientType; icon: React.ElementType; label: string }[] = [
  { type: 'linear', icon: Waves, label: 'Linear' },
  { type: 'radial', icon: Circle, label: 'Radial' },
  { type: 'conic', icon: Disc, label: 'Conic' },
]

const animationDirections: { value: AnimationDirection; label: string }[] = [
  { value: 'normal', label: 'Normal' },
  { value: 'reverse', label: 'Reverse' },
  { value: 'alternate', label: 'Alternate' },
  { value: 'alternate-reverse', label: 'Alt-Reverse' },
]

export default function GradientControls({ config, onChange }: GradientControlsProps) {
  return (
    <div className="space-y-6">
      {/* Gradient Type */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-slate-300">Gradient Type</h3>
        <div className="flex gap-2">
          {gradientTypes.map(({ type, icon: Icon, label }) => (
            <motion.button
              key={type}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onChange({ type })}
              className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                config.type === type
                  ? 'bg-ocean-500/20 border-ocean-500 text-ocean-400'
                  : 'bg-abyss-900/50 border-white/5 text-slate-400 hover:border-white/10'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs font-medium">{label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Angle Control (for linear and conic) */}
      {(config.type === 'linear' || config.type === 'conic') && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-slate-300">Angle</h3>
            <span className="text-xs text-ocean-400 font-mono">{config.angle}°</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="0"
              max="360"
              value={config.angle}
              onChange={(e) => onChange({ angle: parseInt(e.target.value) })}
              className="flex-1"
            />
            <motion.div
              className="w-10 h-10 rounded-lg bg-abyss-900 border border-white/10 flex items-center justify-center"
              style={{ transform: `rotate(${config.angle}deg)` }}
            >
              <div className="w-4 h-0.5 bg-ocean-400 rounded-full" />
            </motion.div>
          </div>
        </div>
      )}

      {/* Radial Controls */}
      {config.type === 'radial' && (
        <>
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-slate-300">Shape</h3>
            <div className="flex gap-2">
              {(['circle', 'ellipse'] as const).map((shape) => (
                <motion.button
                  key={shape}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onChange({ radialShape: shape })}
                  className={`flex-1 py-2 px-4 rounded-lg border text-sm font-medium transition-all ${
                    config.radialShape === shape
                      ? 'bg-ocean-500/20 border-ocean-500 text-ocean-400'
                      : 'bg-abyss-900/50 border-white/5 text-slate-400 hover:border-white/10'
                  }`}
                >
                  {shape.charAt(0).toUpperCase() + shape.slice(1)}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-slate-300">Position</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>X</span>
                  <span>{config.radialPosition?.x ?? 50}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={config.radialPosition?.x ?? 50}
                  onChange={(e) =>
                    onChange({
                      radialPosition: {
                        x: parseInt(e.target.value),
                        y: config.radialPosition?.y ?? 50,
                      },
                    })
                  }
                  className="w-full"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Y</span>
                  <span>{config.radialPosition?.y ?? 50}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={config.radialPosition?.y ?? 50}
                  onChange={(e) =>
                    onChange({
                      radialPosition: {
                        x: config.radialPosition?.x ?? 50,
                        y: parseInt(e.target.value),
                      },
                    })
                  }
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* Animation Speed */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-slate-300">Animation Speed</h3>
          <span className="text-xs text-ocean-400 font-mono">{config.animationSpeed}s</span>
        </div>
        <input
          type="range"
          min="1"
          max="30"
          step="0.5"
          value={config.animationSpeed}
          onChange={(e) => onChange({ animationSpeed: parseFloat(e.target.value) })}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-slate-500">
          <span>Fast</span>
          <span>Slow</span>
        </div>
      </div>

      {/* Animation Direction */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-slate-300">Animation Direction</h3>
        <div className="grid grid-cols-2 gap-2">
          {animationDirections.map(({ value, label }) => (
            <motion.button
              key={value}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onChange({ animationDirection: value })}
              className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all ${
                config.animationDirection === value
                  ? 'bg-ocean-500/20 border-ocean-500 text-ocean-400'
                  : 'bg-abyss-900/50 border-white/5 text-slate-400 hover:border-white/10'
              }`}
            >
              {label}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
