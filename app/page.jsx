'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/markets/Header'
import SearchAndFilter from '@/components/markets/SearchAndFilter'
import MarketTable from '@/components/markets/MarketTable'
import Pagination from '@/components/markets/Pagination'
import SidebarCards from '@/components/markets/SidebarCards'
import LoadingState from '@/components/common/LoadingState'
import EmptyState from '@/components/common/EmptyState'
import ToastContainer from '@/components/common/Toast'

const mockMarkets = [
  {
    id: 'mock-btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    icon: '₿',
    price: 45234.5,
    change: 5.2,
    volatility: 'Medium',
    unlockProgress: 45,
    hot: true,
    category: 'Mainstream',
    endingSoon: false,
    confidence: 45,
  },
  {
    id: 'mock-eth',
    name: 'Ethereum',
    symbol: 'ETH',
    icon: 'Ξ',
    price: 2845.12,
    change: -2.3,
    volatility: 'Medium',
    unlockProgress: 67,
    hot: false,
    category: 'Mainstream',
    endingSoon: true,
    confidence: 67,
  },
  {
    id: 'mock-doge',
    name: 'Dogecoin',
    symbol: 'DOGE',
    icon: 'Ð',
    price: 0.1245,
    change: 1.8,
    volatility: 'High',
    unlockProgress: 82,
    hot: true,
    category: 'Meme',
    endingSoon: false,
    confidence: 82,
  },
  {
    id: 'mock-sol',
    name: 'Solana',
    symbol: 'SOL',
    icon: '◎',
    price: 98.75,
    change: 3.1,
    volatility: 'Low',
    unlockProgress: 25,
    hot: false,
    category: 'Mainstream',
    endingSoon: false,
    confidence: 25,
  },
  {
    id: 'mock-dot',
    name: 'Polkadot',
    symbol: 'DOT',
    icon: '●',
    price: 18.23,
    change: -0.9,
    volatility: 'Medium',
    unlockProgress: 55,
    hot: false,
    category: 'Mainstream',
    endingSoon: false,
    confidence: 55,
  },
]

export default function MarketsPage() {
  const apiBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001'
  const [markets, setMarkets] = useState(mockMarkets)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeSortTab, setActiveSortTab] = useState('Hot')
  const [currentPage, setCurrentPage] = useState(1)
  const [sidebarCollapsed, setSidebarCollapsed] = useState({
    unlock: false,
    ticket: false,
    arena: false,
    ai: false,
  })

  // 拉取市场数据
  useEffect(() => {
    const loadMarkets = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(`${apiBaseUrl}/markets`, {
          cache: 'no-store',
        })

        if (!response.ok) {
          throw new Error('Failed to load markets')
        }

        const payload = await response.json()
        const data = Array.isArray(payload?.data) ? payload.data : []

        const iconMap = {
          BTC: '₿',
          ETH: 'Ξ',
          DOGE: 'Ð',
          SOL: '◎',
          DOT: '●',
          PEPE: '🐸',
          SHIB: '🐶',
        }

        const categoryLabelMap = {
          mainstream: 'Mainstream',
          meme: 'Meme',
          creator: 'Creator',
          defi: 'DeFi',
          gaming: 'Gaming',
        }

        const mapped = data.map((market) => {
          const symbol = market.tokenSymbol || ''
          const volatilityScore = Number(market.volatility) || 0
          const volatility =
            market.volatilityLevel === 'high'
              ? 'High'
              : market.volatilityLevel === 'medium'
              ? 'Medium'
              : market.volatilityLevel === 'low'
              ? 'Low'
              : volatilityScore >= 70
              ? 'High'
              : volatilityScore >= 40
              ? 'Medium'
              : 'Low'

          return {
            id: market.id,
            name: market.tokenName || symbol,
            symbol,
            icon: market.icon || iconMap[symbol] || symbol.slice(0, 1) || '?',
            price: Number(market.currentPrice) || 0,
            change: Number(market.change24hPct) || 0,
            volatility,
            unlockProgress: Number(market.unlockProgressPct) || 0,
            hot: Boolean(market.isHot),
            category: categoryLabelMap[market.category] || 'Other',
            endingSoon: Boolean(market.endingSoon),
            confidence: Number(market.unlockProgressPct) || 0,
          }
        })

        setMarkets(mapped.length > 0 ? mapped : mockMarkets)
      } catch (err) {
        setError(err.message || 'Failed to load markets')
        setMarkets(mockMarkets)
      } finally {
        setLoading(false)
      }
    }

    loadMarkets()
  }, [apiBaseUrl])

  // 过滤市场数据
  const filteredMarkets = markets
    .filter((market) => {
      const matchesSearch =
        market.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        market.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesFilter =
        activeFilter === 'All' || market.category === activeFilter
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      if (activeSortTab === 'Hot') {
        return Number(b.hot) - Number(a.hot)
      }
      if (activeSortTab === 'EndingSoon') {
        return Number(b.endingSoon) - Number(a.endingSoon)
      }
      if (activeSortTab === 'Confidence') {
        return b.confidence - a.confidence
      }
      if (activeSortTab === 'Volatility') {
        const aScore =
          a.volatility === 'High' ? 3 : a.volatility === 'Medium' ? 2 : 1
        const bScore =
          b.volatility === 'High' ? 3 : b.volatility === 'Medium' ? 2 : 1
        return bScore - aScore
      }
      return 0
    })

  return (
    <div className='min-h-screen bg-gray-950'>
      <Header />

      <main className='container mx-auto px-4 py-6'>
        {/* 搜索和筛选 */}
        <SearchAndFilter
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          activeSortTab={activeSortTab}
          setActiveSortTab={setActiveSortTab}
        />

        {/* 市场列表和侧边栏 */}
        <div className='grid grid-cols-12 gap-6 mt-6'>
          {/* 左侧：市场列表 */}
          <div className='col-span-12 lg:col-span-8'>
            {loading ? (
              <LoadingState />
            ) : filteredMarkets.length === 0 ? (
              <EmptyState onClear={() => setSearchQuery('')} />
            ) : (
              <>
                {error && (
                  <div className='bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-center text-yellow-300 mb-4'>
                    {error}. Showing mock data.
                  </div>
                )}
                <MarketTable markets={filteredMarkets} />
                <Pagination
                  currentPage={currentPage}
                  totalPages={5}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </div>

          {/* 右侧：信息卡 */}
          <aside className='col-span-12 lg:col-span-4'>
            <SidebarCards
              collapsed={sidebarCollapsed}
              setCollapsed={setSidebarCollapsed}
            />
          </aside>
        </div>
      </main>

      <ToastContainer />
    </div>
  )
}
