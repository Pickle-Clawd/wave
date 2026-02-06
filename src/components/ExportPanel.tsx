'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GradientConfig, ExportFormat } from '@/types/gradient'
import { exportGradient } from '@/lib/gradient-utils'
import { Copy, Check, Code2, FileCode, Palette, Variable } from 'lucide-react'

interface ExportPanelProps {
  config: GradientConfig
}

const exportFormats: { format: ExportFormat; icon: React.ElementType; label: string; description: string }[] = [
  { format: 'css', icon: Code2, label: 'Raw CSS', description: 'Basic gradient CSS' },
  { format: 'keyframes', icon: FileCode, label: 'Keyframes', description: 'Full animation CSS' },
  { format: 'tailwind', icon: Palette, label: 'Tailwind', description: 'Tailwind config' },
  { format: 'variables', icon: Variable, label: 'Variables', description: 'CSS custom properties' },
]

export default function ExportPanel({ config }: ExportPanelProps) {
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>('keyframes')
  const [copied, setCopied] = useState(false)

  const code = exportGradient(config, selectedFormat)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-4">
      {/* Format Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2">
        {exportFormats.map(({ format, icon: Icon, label, description }) => (
          <motion.button
            key={format}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedFormat(format)}
            className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg border transition-all ${
              selectedFormat === format
                ? 'bg-ocean-500/20 border-ocean-500 text-ocean-400'
                : 'bg-abyss-900/50 border-white/5 text-slate-400 hover:border-white/10'
            }`}
          >
            <Icon size={16} />
            <div className="text-left">
              <p className="text-xs font-medium">{label}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Code Display */}
      <div className="relative">
        <div className="absolute top-3 right-3 z-10">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              copied
                ? 'bg-green-500/20 text-green-400'
                : 'bg-ocean-500/20 text-ocean-400 hover:bg-ocean-500/30'
            }`}
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <Check size={14} />
                  Copied!
                </motion.div>
              ) : (
                <motion.div
                  key="copy"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center gap-1.5"
                >
                  <Copy size={14} />
                  Copy
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <pre className="p-4 pr-24 bg-abyss-950 rounded-xl border border-white/5 overflow-x-auto text-xs text-slate-300 font-mono leading-relaxed max-h-[300px] overflow-y-auto">
          <code>{code}</code>
        </pre>
      </div>

      {/* Quick Tips */}
      <div className="text-xs text-slate-500 space-y-1">
        {selectedFormat === 'keyframes' && (
          <p>Copy this CSS and add the <code className="text-ocean-400">.gradient</code> class to your element.</p>
        )}
        {selectedFormat === 'tailwind' && (
          <p>Merge this config with your existing <code className="text-ocean-400">tailwind.config.js</code>.</p>
        )}
        {selectedFormat === 'variables' && (
          <p>Add to your <code className="text-ocean-400">:root</code> selector for global access.</p>
        )}
      </div>
    </div>
  )
}
