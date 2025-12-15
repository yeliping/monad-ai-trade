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

export default function MarketsPage() {
  const [markets, setMarkets] = useState([])
  const [loading, setLoading] = useState(true)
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

  // 模拟数据加载
  useEffect(() => {
    const loadMarkets = async () => {
      // 模拟 API 调用
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setMarkets([
        {
          id: 1,
          name: 'Bitcoin',
          symbol: 'BTC',
          icon: '₿',
          price: 45234.5,
          change: 5.2,
          volatility: 'High',
          unlockProgress: 45,
          hot: true,
        },
        {
          id: 2,
          name: 'Ethereum',
          symbol: 'ETH',
          icon: 'Ξ',
          price: 2845.12,
          change: -2.3,
          volatility: 'Medium',
          unlockProgress: 67,
          hot: true,
        },
        {
          id: 3,
          name: 'Dogecoin',
          symbol: 'DOGE',
          icon: 'Ð',
          price: 0.1245,
          change: 1.8,
          volatility: 'High',
          unlockProgress: 82,
          hot: false,
        },
        {
          id: 4,
          name: 'Solana',
          symbol: 'SOL',
          icon: '◎',
          price: 98.75,
          change: 3.1,
          volatility: 'Low',
          unlockProgress: 25,
          hot: false,
        },
        {
          id: 5,
          name: 'Polkadot',
          symbol: 'DOT',
          icon: '●',
          price: 18.23,
          change: -0.9,
          volatility: 'Medium',
          unlockProgress: 55,
          hot: false,
        },
      ])
      setLoading(false)
    }

    loadMarkets()
  }, [])

  // 过滤市场数据
  const filteredMarkets = markets.filter((market) => {
    const matchesSearch =
      market.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      market.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter =
      activeFilter === 'All' || market.category === activeFilter
    return matchesSearch && matchesFilter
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
