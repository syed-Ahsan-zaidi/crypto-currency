import './globals.css'
import type { Metadata } from 'next' 
import { Inter } from 'next/font/google'
import Link from 'next/link'
import Footer from './components/footer'
const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CryptoThick Dashboard',
  description: 'Real-time Market Insights using Next.js ISR & SSR',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-950 text-slate-50 min-h-screen`}>
        <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              CryptoThick
            </Link>
            <div className="flex gap-6 text-sm font-medium text-slate-400">
              <Link href="/" className="hover:text-white transition-colors">Market</Link>
              <span className="text-slate-700">|</span>
              <span className="text-xs bg-slate-800 px-2 py-1 rounded text-emerald-400 border border-emerald-500/20">
                Live Data
              </span>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-6 py-8">
          {children}
        </main>
        <Footer/>
      </body>
    </html>
  )
}