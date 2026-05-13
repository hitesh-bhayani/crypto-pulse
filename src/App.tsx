import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, RefreshCw, Activity, DollarSign } from 'lucide-react'

interface CryptoData {
  id: string
  symbol: string
  name: string
  current_price: number
  price_change_percentage_24h: number
  image: string
}

function App() {
  const [data, setData] = useState<CryptoData[]>([])
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<string>('')

  const fetchPrices = async () => {
    setLoading(true)
    try {
      const response = await fetch(
        'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=6&page=1&sparkline=false'
      )
      const result = await response.json()
      setData(result)
      setLastUpdated(new Date().toLocaleTimeString())
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPrices()
    const interval = setInterval(fetchPrices, 60000) // Refresh every minute
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-cyan-500/30">
      <div className="max-w-6xl mx-auto p-6 md:p-12 space-y-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-12">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-bold tracking-widest uppercase text-xs">
              <Activity className="w-4 h-4" />
              Live Market Data
            </div>
            <h1 className="text-5xl font-black text-white tracking-tight">
              Crypto <span className="text-cyan-500">Pulse</span>
            </h1>
            <p className="text-slate-400 max-w-md">
              Real-time monitoring of the world's leading digital assets. Updated every 60 seconds.
            </p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <button 
              onClick={fetchPrices}
              disabled={loading}
              className="group flex items-center gap-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white px-6 py-3 rounded-2xl transition-all active:scale-95 border border-slate-700 shadow-xl"
            >
              <RefreshCw className={`w-4 h-4 group-hover:rotate-180 transition-transform duration-500 ${loading ? 'animate-spin' : ''}`} />
              Refresh Now
            </button>
            <span className="text-xs text-slate-500 tabular-nums">Last sync: {lastUpdated}</span>
          </div>
        </header>

        {/* Dashboard Grid */}
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading && data.length === 0 ? (
            Array(6).fill(0).map((_, i) => (
              <div key={i} className="h-64 bg-slate-900/50 rounded-3xl animate-pulse border border-slate-800" />
            ))
          ) : (
            data.map((coin) => (
              <div 
                key={coin.id} 
                className="group relative bg-slate-900/40 backdrop-blur-xl border border-slate-800 p-8 rounded-[2rem] hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/5"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <img src={coin.image} alt={coin.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <h3 className="font-bold text-lg text-white leading-tight">{coin.name}</h3>
                      <span className="text-slate-500 uppercase text-xs font-semibold">{coin.symbol}</span>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-bold px-3 py-1 rounded-full ${
                    coin.price_change_percentage_24h >= 0 
                    ? 'bg-emerald-500/10 text-emerald-400' 
                    : 'bg-rose-500/10 text-rose-400'
                  }`}>
                    {coin.price_change_percentage_24h >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-slate-500 text-xs font-medium uppercase tracking-wider">Current Price</span>
                  <div className="flex items-baseline gap-1 text-3xl font-black text-white tracking-tighter tabular-nums">
                    <span className="text-slate-400 text-xl font-medium">$</span>
                    {coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className={`absolute bottom-0 right-0 w-32 h-32 opacity-10 blur-3xl rounded-full -z-10 transition-opacity group-hover:opacity-30 ${
                  coin.price_change_percentage_24h >= 0 ? 'bg-emerald-500' : 'bg-rose-500'
                }`} />
              </div>
            ))
          )}
        </main>

        {/* Footer */}
        <footer className="pt-12 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500 border-t border-slate-900">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-500" />
            <span>Day 2: 30-Minute Frontend Challenge</span>
          </div>
          <div className="flex gap-6">
            <span className="hover:text-cyan-400 transition-colors cursor-default">React 19</span>
            <span className="hover:text-cyan-400 transition-colors cursor-default">Tailwind 4</span>
            <span className="hover:text-cyan-400 transition-colors cursor-default">CoinGecko API</span>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
