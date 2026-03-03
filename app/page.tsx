import SearchBar from './components/searchbar'
import Link from 'next/link'

async function getMarketData() {
  const res = await fetch(
    'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100',
    { 
      next: { revalidate: 30 },
      headers: {
        'x-cg-demo-api-key': process.env.COIN_API_KEY || '' 
      }
    }
  );

  if (!res.ok) return [];
  return res.json();
}

export default async function Home() {
  const coins = await getMarketData();

  return (
    <div className="space-y-8 p-4">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-bold text-white">Market Overview</h1>
        <SearchBar coins={coins} />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coins.slice(0, 12).map((coin: any) => (
          <Link 
            href={`/coin/${coin.id}`} 
            key={coin.id} 
            className="group p-6 bg-slate-900 border border-slate-800 rounded-3xl hover:border-blue-500 transition-all shadow-xl block"
          >
            <div className="flex items-center gap-3 mb-4">
              <img src={coin.image} alt={coin.name} className="w-8 h-8" />
              <h3 className="font-bold text-white group-hover:text-blue-400 transition-colors">
              {coin.name}
              </h3>
            </div>
            <p className="text-2xl font-mono text-emerald-400 font-bold">
              ${coin.current_price.toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}