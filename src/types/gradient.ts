export type GradientType = 'linear' | 'radial' | 'conic'

export type AnimationDirection = 'normal' | 'reverse' | 'alternate' | 'alternate-reverse'

export interface ColorStop {
  id: string
  color: string
  position: number // 0-100
}

export interface GradientConfig {
  type: GradientType
  angle: number // 0-360 for linear/conic
  colorStops: ColorStop[]
  animationSpeed: number // seconds
  animationDirection: AnimationDirection
  radialShape?: 'circle' | 'ellipse'
  radialPosition?: { x: number; y: number }
}

export interface Preset {
  id: string
  name: string
  description: string
  config: GradientConfig
}

export type ExportFormat = 'css' | 'keyframes' | 'tailwind' | 'variables'
