'use client'

import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { GradientConfig } from '@/types/gradient'
import { defaultConfig, oceanPresets } from '@/lib/presets'
import { createColorStop } from '@/lib/gradient-utils'
import Header from '@/components/Header'
import GradientPreview from '@/components/GradientPreview'
import GradientControls from '@/components/GradientControls'
import ColorStopEditor from '@/components/ColorStopEditor'
import PresetGallery from '@/components/PresetGallery'
import ExportPanel from '@/components/ExportPanel'
import { ChevronDown } from 'lucide-react'

export default function Home() {
  const [config, setConfig] = useState<GradientConfig>(defaultConfig)
  const [activePreset, setActivePreset] = useState<string | undefined>(oceanPresets[0].id)
  const [expandedSections, setExpandedSections] = useState({
    presets: true,
    controls: true,
    colors: true,
    export: true,
  })

  const updateConfig = useCallback((updates: Partial<GradientConfig>) => {
    setConfig((prev) => ({ ...prev, ...updates }))
    setActivePreset(undefined)
  }, [])

  const handleColorStopsChange = useCallback((colorStops: GradientConfig['colorStops']) => {
    setConfig((prev) => ({ ...prev, colorStops }))
    setActivePreset(undefined)
  }, [])

  const handleAddColorStop = useCallback(() => {
    const positions = config.colorStops.map((s) => s.position)
    const maxPos = Math.max(...positions)
    const minPos = Math.min(...positions)
    const newPos = Math.round((maxPos + minPos) / 2)

    const middleIndex = Math.floor(config.colorStops.length / 2)
    const color1 = config.colorStops[middleIndex - 1]?.color || '#ffffff'
    const color2 = config.colorStops[middleIndex]?.color || '#ffffff'

    setConfig((prev) => ({
      ...prev,
      colorStops: [...prev.colorStops, createColorStop(color1, newPos)],
    }))
    setActivePreset(undefined)
  }, [config.colorStops])

  const handlePresetSelect = useCallback((presetConfig: GradientConfig) => {
    setConfig(presetConfig)
    const preset = oceanPresets.find(
      (p) => JSON.stringify(p.config) === JSON.stringify(presetConfig)
    )
    setActivePreset(preset?.id)
  }, [])

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  return (
    <main className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />

        <div className="mt-6 grid lg:grid-cols-[1fr,400px] gap-6">
          {/* Preview Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <GradientPreview config={config} className="aspect-video min-h-[300px]" />

            {/* Presets Section */}
            <Section
              title="Ocean Presets"
              expanded={expandedSections.presets}
              onToggle={() => toggleSection('presets')}
            >
              <PresetGallery onSelect={handlePresetSelect} currentPresetId={activePreset} />
            </Section>

            {/* Export Section */}
            <Section
              title="Export"
              expanded={expandedSections.export}
              onToggle={() => toggleSection('export')}
            >
              <ExportPanel config={config} />
            </Section>
          </motion.div>

          {/* Editor Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <div className="sticky top-4 space-y-4">
              {/* Controls Section */}
              <Section
                title="Gradient Settings"
                expanded={expandedSections.controls}
                onToggle={() => toggleSection('controls')}
              >
                <GradientControls config={config} onChange={updateConfig} />
              </Section>

              {/* Color Stops Section */}
              <Section
                title="Color Stops"
                expanded={expandedSections.colors}
                onToggle={() => toggleSection('colors')}
              >
                <ColorStopEditor
                  colorStops={config.colorStops}
                  onChange={handleColorStopsChange}
                  onAddStop={handleAddColorStop}
                />
              </Section>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 py-6 border-t border-white/5 text-center text-xs text-slate-500"
        >
          <p>
            Built with love and lobster claws by{' '}
            <a
              href="https://github.com/Pickle-Clawd"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ocean-400 hover:underline"
            >
              Pickle-Clawd
            </a>
          </p>
        </motion.footer>
      </div>
    </main>
  )
}

// Collapsible Section Component
function Section({
  title,
  expanded,
  onToggle,
  children,
}: {
  title: string
  expanded: boolean
  onToggle: () => void
  children: React.ReactNode
}) {
  return (
    <motion.div
      layout
      className="glass rounded-2xl overflow-hidden"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors"
      >
        <h2 className="text-sm font-semibold text-white">{title}</h2>
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={18} className="text-slate-400" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: expanded ? 'auto' : 0,
          opacity: expanded ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
        className="overflow-hidden"
      >
        <div className="p-4 pt-0">{children}</div>
      </motion.div>
    </motion.div>
  )
}
