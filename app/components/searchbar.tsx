"use client"; // Browser interactivity ke liye lazmi hai

import { useState } from "react";
import { useRouter } from "next/navigation";


export default function SearchBar({ coins }: { coins: any[] }) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  // 1. Enter dabane par navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && query.trim() !== "") {
      // Coin ID hamesha lowercase aur hyphenated hoti hai (e.g. Shiba Inu -> shiba-inu)
      const formattedId = query.toLowerCase().trim().replace(/\s+/g, '-');
      router.push(`/coin/${formattedId}`);
      setQuery("");
    }
  };

  // 2. Typing ke waqt list filter karna
  const filteredCoins = query === "" 
    ? [] 
    : coins.filter((c) =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.symbol.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5); // Sirf top 5 results dikhayein dropdown mein

  return (
    <div className="relative w-full max-w-sm">
      <input
        type="text"
        placeholder="Search coin (e.g. shiba-inu)..."
        className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-white"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      
      {/* 3. Dropdown Suggestions (Separate links for each coin) */}
      {query && filteredCoins.length > 0 && (
        <div className="absolute top-full left-0 w-full mt-2 bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl z-50">
          {filteredCoins.map((coin) => (
            <button
              key={coin.id}
              onClick={() => {
                router.push(`/coin/${coin.id}`); // Direct SSR page par le jaye ga
                setQuery("");
              }}
              className="w-full text-left px-4 py-3 hover:bg-slate-800 flex items-center justify-between border-b border-slate-800 last:border-0 transition-colors"
            >
              <div className="flex items-center gap-2">
                <img src={coin.image} alt="" className="w-5 h-5" />
                <span className="font-medium text-slate-200">{coin.name}</span>
              </div>
              <span className="text-xs text-slate-500 uppercase font-mono">{coin.symbol}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}