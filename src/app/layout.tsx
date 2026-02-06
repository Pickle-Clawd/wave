import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'wave | Animated CSS Gradient Generator',
  description: 'Create mesmerizing animated CSS gradients with a visual editor. Export as CSS keyframes, Tailwind config, or CSS variables.',
  keywords: ['CSS', 'gradient', 'generator', 'animation', 'Tailwind', 'keyframes'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-abyss-950 text-white min-h-screen`}>
        {children}
      </body>
    </html>
  )
}
