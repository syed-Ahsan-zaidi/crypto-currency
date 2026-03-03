import Link from 'next/link';

export default function Footer() {
  return (
    
    <footer className="mt-3 border-t border-slate-800 bg-slate-900/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="col-span-1 md:col-span-1 space-y-4">
            <Link href="/" className="text-xs font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              CryptoThick
            </Link>
            <p className="text-white text-sm leading-relaxed">
              Real-time market insights powered by Next.js ISR. Stay ahead in the crypto game with thick data.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-white">
              <li><Link href="/" className="hover:text-blue-400 transition">Market Overview</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition">Top Gainers</Link></li>
              <li><Link href="#" className="hover:text-blue-400 transition">Watchlist</Link></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-white">
              <li><a href="https://www.coingecko.com/en/api" target="_blank" className="hover:text-emerald-400 transition">CoinGecko API</a></li>
              <li><Link href="#" className="hover:text-emerald-400 transition">Documentation</Link></li>
              <li><Link href="#" className="hover:text-emerald-400 transition">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Column 4: System Status */}
          <div className="bg-slate-800/50 p-6 rounded-2xl border border-white/5">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-3">API Status</h4>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
              <span className="text-emerald-400 text-sm font-medium">Operational</span>
            </div>
            <p className="text-[10px] text-white mt-2 italic">Refreshed every 30 seconds</p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white">
          <p>© 2026 CryptoThick Dashboard. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer">Built with Next.js 16</span>
            <span className="hover:text-white cursor-pointer">Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}