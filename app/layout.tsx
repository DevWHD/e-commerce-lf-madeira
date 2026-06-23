import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Playfair_Display } from 'next/font/google'
import { ClientThemeProvider } from '@/components/theme-provider'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const playfairDisplay = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'LF Madeira Real - Móveis Artesanais em Madeira Maciça',
  description: 'Móveis artesanais de alta qualidade em madeira maciça. Mesas, cadeiras, armários e peças customizadas.',
  keywords: 'móveis madeira, móveis artesanais, madeira maciça, móveis sob encomenda, madeira real',
}

export const viewport: Viewport = {
  themeColor: '#8B5E3C',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable}`} suppressHydrationWarning>
      <body className="bg-background text-foreground font-sans antialiased">
        <ClientThemeProvider>
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ClientThemeProvider>
      </body>
    </html>
  )
}
