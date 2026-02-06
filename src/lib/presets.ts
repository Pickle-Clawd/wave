import { Preset } from '@/types/gradient'

export const oceanPresets: Preset[] = [
  {
    id: 'deep-abyss',
    name: 'Deep Abyss',
    description: 'The mysterious depths of the ocean',
    config: {
      type: 'linear',
      angle: 180,
      colorStops: [
        { id: 'da-1', color: '#0f0c29', position: 0 },
        { id: 'da-2', color: '#302b63', position: 50 },
        { id: 'da-3', color: '#24243e', position: 100 },
      ],
      animationSpeed: 10,
      animationDirection: 'alternate',
    },
  },
  {
    id: 'coral-reef',
    name: 'Coral Reef',
    description: 'Vibrant colors of tropical coral',
    config: {
      type: 'linear',
      angle: 135,
      colorStops: [
        { id: 'cr-1', color: '#ff6b6b', position: 0 },
        { id: 'cr-2', color: '#feca57', position: 33 },
        { id: 'cr-3', color: '#48dbfb', position: 66 },
        { id: 'cr-4', color: '#ff9ff3', position: 100 },
      ],
      animationSpeed: 6,
      animationDirection: 'normal',
    },
  },
  {
    id: 'bioluminescence',
    name: 'Bioluminescence',
    description: 'Glowing creatures of the deep',
    config: {
      type: 'radial',
      angle: 0,
      colorStops: [
        { id: 'bl-1', color: '#00d2ff', position: 0 },
        { id: 'bl-2', color: '#3a47d5', position: 50 },
        { id: 'bl-3', color: '#0a0a23', position: 100 },
      ],
      animationSpeed: 4,
      animationDirection: 'alternate',
      radialShape: 'circle',
      radialPosition: { x: 50, y: 50 },
    },
  },
  {
    id: 'sunset-tide',
    name: 'Sunset Tide',
    description: 'Golden hour over calm waters',
    config: {
      type: 'linear',
      angle: 225,
      colorStops: [
        { id: 'st-1', color: '#ff7e5f', position: 0 },
        { id: 'st-2', color: '#feb47b', position: 30 },
        { id: 'st-3', color: '#7ec8e3', position: 70 },
        { id: 'st-4', color: '#0077b6', position: 100 },
      ],
      animationSpeed: 8,
      animationDirection: 'alternate',
    },
  },
  {
    id: 'arctic-aurora',
    name: 'Arctic Aurora',
    description: 'Northern lights over icy waters',
    config: {
      type: 'conic',
      angle: 0,
      colorStops: [
        { id: 'aa-1', color: '#00c9ff', position: 0 },
        { id: 'aa-2', color: '#92fe9d', position: 25 },
        { id: 'aa-3', color: '#f9d423', position: 50 },
        { id: 'aa-4', color: '#ff4e50', position: 75 },
        { id: 'aa-5', color: '#00c9ff', position: 100 },
      ],
      animationSpeed: 12,
      animationDirection: 'normal',
    },
  },
  {
    id: 'kelp-forest',
    name: 'Kelp Forest',
    description: 'Swaying underwater gardens',
    config: {
      type: 'linear',
      angle: 90,
      colorStops: [
        { id: 'kf-1', color: '#134e5e', position: 0 },
        { id: 'kf-2', color: '#1a6b4c', position: 40 },
        { id: 'kf-3', color: '#71b280', position: 70 },
        { id: 'kf-4', color: '#134e5e', position: 100 },
      ],
      animationSpeed: 7,
      animationDirection: 'alternate',
    },
  },
  {
    id: 'midnight-zone',
    name: 'Midnight Zone',
    description: 'Where no sunlight reaches',
    config: {
      type: 'radial',
      angle: 0,
      colorStops: [
        { id: 'mz-1', color: '#1a1a2e', position: 0 },
        { id: 'mz-2', color: '#16213e', position: 40 },
        { id: 'mz-3', color: '#0f3460', position: 70 },
        { id: 'mz-4', color: '#000000', position: 100 },
      ],
      animationSpeed: 15,
      animationDirection: 'alternate',
      radialShape: 'ellipse',
      radialPosition: { x: 50, y: 30 },
    },
  },
  {
    id: 'tropical-lagoon',
    name: 'Tropical Lagoon',
    description: 'Crystal clear tropical waters',
    config: {
      type: 'linear',
      angle: 160,
      colorStops: [
        { id: 'tl-1', color: '#00b4db', position: 0 },
        { id: 'tl-2', color: '#0083b0', position: 35 },
        { id: 'tl-3', color: '#00d9ff', position: 65 },
        { id: 'tl-4', color: '#48dbfb', position: 100 },
      ],
      animationSpeed: 5,
      animationDirection: 'normal',
    },
  },
]

export const defaultConfig = oceanPresets[0].config
