'use client'

import { motion } from 'framer-motion'
import { GradientConfig } from '@/types/gradient'
import { generateGradientCSS } from '@/lib/gradient-utils'
import { useMemo } from 'react'

interface GradientPreviewProps {
  config: GradientConfig
  className?: string
}

export default function GradientPreview({ config, className = '' }: GradientPreviewProps) {
  const gradientStyle = useMemo(() => {
    const gradient = generateGradientCSS(config)
    const animationClass =
      config.type === 'radial' ? 'animate-radial' :
      config.type === 'conic' ? 'animate-conic' :
      'animate-gradient'

    return {
      background: gradient,
      '--animation-duration': `${config.animationSpeed}s`,
      '--animation-direction': config.animationDirection,
    } as React.CSSProperties
  }, [config])

  const animationClass = useMemo(() => {
    return config.type === 'radial' ? 'animate-radial' :
           config.type === 'conic' ? 'animate-conic' :
           'animate-gradient'
  }, [config.type])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`relative overflow-hidden rounded-2xl ${className}`}
    >
      <div
        className={`w-full h-full ${animationClass}`}
        style={gradientStyle}
      />

      {/* Subtle wave overlay effect */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            fill="white"
            animate={{
              d: [
                "M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,160L48,181.3C96,203,192,245,288,250.7C384,256,480,224,576,213.3C672,203,768,213,864,229.3C960,245,1056,267,1152,261.3C1248,256,1344,224,1392,208L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </svg>
      </div>
    </motion.div>
  )
}
