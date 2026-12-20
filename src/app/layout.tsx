import type { Metadata, Viewport } from 'next'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-500.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/ibm-plex-sans/latin-700.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import '@fontsource/jetbrains-mono/latin-600.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tachfine El Farouki · Ingénieur MIAGE, Backend & IA',
  description:
    'Portfolio de Tachfine El Farouki : projets backend, agents IA et vision par ordinateur, expériences et formation.',
}

export const viewport: Viewport = {
  themeColor: '#0B1120',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
