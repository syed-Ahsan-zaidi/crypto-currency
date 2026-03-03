import { Metadata } from "next";
// 1. Type define karein Next.js 15/16 ke mutabiq
type Props = {
  params: Promise<{ id: string }>;
};

async function getCoinDetails(id: string) {
  try {
    const res = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`, {
      cache: 'no-store', // SSR: Har request par fresh data
      headers: {
        'x-cg-demo-api-key': process.env.COIN_API_KEY || ''
      }
    });

    if (!res.ok) return null; // Crash karne ki bajaye null return karein
    return res.json();
  } catch (err) {
    return null; 
  }
}
export const metadata: Metadata = {
  title: 'search coin',
  description: 'Real-time Market Insights using Next.js ISR & SSR',
}

export default async function CoinPage({ params }: Props) {
  // 2. Sabse important step: params ko await karna
  const { id } = await params; 
  const coin = await getCoinDetails(id);

  // 3. Agar data na miley (Error handling)
  if (!coin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h1 className="text-3xl font-bold text-rose-500">Coin Not Found</h1>
        <p className="text-slate-400 mt-2">Ya to ID galat hai ya API limit khatam ho gayi hai.</p>
        <a href="/" className="mt-6 px-6 py-2 bg-blue-600 rounded-full hover:bg-blue-700 transition">
          Back to Dashboard
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex items-center gap-6 p-8 bg-slate-900/50 rounded-3xl border border-white/10 backdrop-blur-md">
        <img src={coin.image.large} alt={coin.name} className="w-24 h-24 drop-shadow-2xl" />
        <div>
          <h1 className="text-5xl font-extrabold tracking-tight">{coin.name}</h1>
          <p className="text-slate-400 text-xl uppercase font-mono">{coin.symbol}</p>
        </div>
      </div>

    {/* Stats Section */}
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Price Card */}
  <div className="p-6 rounded-3xl bg-slate-900 border border-white/10 shadow-xl hover:border-emerald-500/30 transition-all">
    <p className="text-white text-xs uppercase font-bold tracking-widest mb-2">Price (USD)</p>
    <p className="text-3xl font-mono text-green-500 font-bold drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
      ${coin.market_data.current_price.usd.toLocaleString()}
    </p>
  </div>

  {/* Market Rank Card */}
  <div className="p-6 rounded-3xl bg-slate-900 border border-white/10 shadow-xl hover:border-blue-500/30 transition-all">
    <p className="text-white text-xs uppercase font-bold tracking-widest mb-2">Market Rank</p>
    <p className="text-3xl font-mono text-green-500 font-bold">
      #{coin.market_cap_rank}
    </p>
  </div>

  {/* 24h High Card */}
  <div className="p-6 rounded-3xl bg-slate-900 border border-white/10 shadow-xl hover:border-blue-400/30 transition-all">
    <p className="text-white text-xs uppercase font-bold tracking-widest mb-2">24h High</p>
    <p className="text-3xl font-mono text-green-500 font-bold drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
      ${coin.market_data.high_24h.usd.toLocaleString()}
    </p>
  </div>
</div>

      {/* Description */}
      <div className="p-8 rounded-3xl bg-slate-900/30 border border-white/5">
        <h2 className="text-2xl font-bold mb-4">Market Insights</h2>
        <div 
          className="text-slate-300 leading-relaxed prose prose-invert"
          dangerouslySetInnerHTML={{ __html: coin.description.en || "No details available." }}
        />
      </div>
    </div>
  );
}