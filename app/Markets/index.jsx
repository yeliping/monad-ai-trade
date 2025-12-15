import React, { useState, useEffect } from 'react'
// import { useState, useEffect } from 'react'

// ============================================
// 主页面组件
// ============================================
const MarketsPage = () => {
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

  // 模拟数据
  useEffect(() => {
    setTimeout(() => {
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
    }, 1000)
  }, [])

  return (
    <div className='min-h-screen bg-gray-950'>
      {/* 顶部导航栏 */}
      <Header />

      {/* 主内容区 */}
      <main className='container mx-auto px-4 py-6'>
        {/* 搜索和筛选区 */}
        <SearchAndFilterSection
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          activeSortTab={activeSortTab}
          setActiveSortTab={setActiveSortTab}
        />

        {/* 市场列表和侧边栏 */}
        <div className='grid grid-cols-12 gap-6 mt-6'>
          {/* 左侧：市场列表 - 8列 */}
          <div className='col-span-12 lg:col-span-8'>
            {loading ? (
              <LoadingState />
            ) : markets.length === 0 ? (
              <EmptyState onClear={() => setSearchQuery('')} />
            ) : (
              <>
                <MarketTable markets={markets} />
                <Pagination
                  currentPage={currentPage}
                  totalPages={5}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </div>

          {/* 右侧：信息卡 - 4列 */}
          <aside className='col-span-12 lg:col-span-4'>
            <SidebarCards
              collapsed={sidebarCollapsed}
              setCollapsed={setSidebarCollapsed}
            />
          </aside>
        </div>
      </main>

      {/* Toast 通知 */}
      <ToastContainer />
    </div>
  )
}

// ============================================
// 1. 顶部导航栏组件
// ============================================
const Header = () => {
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const [selectedNetwork, setSelectedNetwork] = useState('Ethereum')

  return (
    <header className='w-full bg-gray-900 border-b border-gray-800 sticky top-0 z-50'>
      <nav className='container mx-auto px-4 h-16 flex items-center justify-between'>
        {/* 左侧：Logo + 主导航 */}
        <div className='flex items-center gap-8'>
          {/* Logo */}
          <div className='flex items-center gap-2'>
            <div className='w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white'>
              C
            </div>
            <span className='text-xl font-bold text-white'>CRUX TRADE</span>
          </div>

          {/* 主导航 */}
          <div className='hidden md:flex items-center gap-6'>
            <NavLink active href='#markets'>
              Markets
            </NavLink>
            <NavLink href='#ai'>AI</NavLink>
            <NavLink href='#ticket'>Ticket</NavLink>
            <NavLink href='#arena'>Arena</NavLink>
          </div>
        </div>

        {/* 右侧：网络选择 + 钱包 + 用户 */}
        <div className='flex items-center gap-4'>
          {/* 网络选择器 */}
          <NetworkSelector
            selected={selectedNetwork}
            onChange={setSelectedNetwork}
          />

          {/* 连接钱包按钮 */}
          <button
            onClick={() => setIsWalletConnected(!isWalletConnected)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              isWalletConnected
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isWalletConnected ? '0x742d...6c7F' : 'Connect Wallet'}
          </button>

          {/* 用户菜单 */}
          {isWalletConnected && (
            <button className='w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-gray-700'>
              👤
            </button>
          )}
        </div>
      </nav>
    </header>
  )
}

// 导航链接组件
const NavLink = ({ children, href, active }) => (
  <a
    href={href}
    className={`text-sm font-medium transition-colors ${
      active
        ? 'text-white border-b-2 border-blue-500 pb-1'
        : 'text-gray-400 hover:text-white'
    }`}
  >
    {children}
  </a>
)

// 网络选择器组件
const NetworkSelector = ({ selected, onChange }) => {
  const networks = ['Ethereum', 'BSC', 'Polygon', 'Arbitrum']

  return (
    <div className='relative'>
      <select
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className='appearance-none bg-gray-800 border border-gray-700 text-white px-4 py-2 pr-8 rounded-lg text-sm cursor-pointer hover:bg-gray-750 focus:outline-none focus:ring-2 focus:ring-blue-500'
      >
        {networks.map((network) => (
          <option key={network} value={network}>
            {network}
          </option>
        ))}
      </select>
      <div className='absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none'>
        <svg
          className='w-4 h-4 text-gray-400'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M19 9l-7 7-7-7'
          />
        </svg>
      </div>
    </div>
  )
}

// ============================================
// 2. 搜索和筛选区域
// ============================================
const SearchAndFilterSection = ({
  searchQuery,
  setSearchQuery,
  activeFilter,
  setActiveFilter,
  activeSortTab,
  setActiveSortTab,
}) => {
  const filters = ['All', 'Meme', 'Creator', 'DeFi', 'Gaming']
  const sortTabs = [
    { id: 'Hot', label: 'Hot', icon: '🔥' },
    { id: 'EndingSoon', label: 'Ending Soon', icon: '⏰' },
    { id: 'Confidence', label: 'Confidence', icon: '💎' },
    { id: 'Volatility', label: 'Volatility', icon: '📊' },
  ]

  return (
    <section>
      {/* 搜索栏 */}
      <div className='relative'>
        <input
          type='text'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder='Search by token, project, or creator...'
          className='w-full bg-gray-900 border border-gray-800 rounded-lg px-12 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <svg
          className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
          />
        </svg>
      </div>

      {/* 筛选和排序 */}
      <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-4'>
        {/* 筛选标签 */}
        <div className='flex items-center gap-2'>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-750'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* 排序选项 */}
        <div className='flex items-center gap-2'>
          {sortTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSortTab(tab.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                activeSortTab === tab.id
                  ? 'bg-gray-800 text-white border border-blue-500'
                  : 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

// ============================================
// 3. 市场列表表格
// ============================================
const MarketTable = ({ markets }) => {
  return (
    <div className='bg-gray-900 rounded-lg border border-gray-800 overflow-hidden'>
      <div className='overflow-x-auto'>
        <table className='w-full'>
          <thead>
            <tr className='bg-gray-800 border-b border-gray-700'>
              <th className='px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                Market
              </th>
              <th className='px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                Token Price
              </th>
              <th className='px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                R% (24h)
              </th>
              <th className='px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                Volatility
              </th>
              <th className='px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                Unlock Status
              </th>
              <th className='px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-800'>
            {markets.map((market) => (
              <MarketRow key={market.id} market={market} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// 市场行组件
const MarketRow = ({ market }) => {
  return (
    <tr className='hover:bg-gray-800 transition-colors'>
      {/* Market Info */}
      <td className='px-6 py-4 whitespace-nowrap'>
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-xl'>
            {market.icon}
          </div>
          <div>
            <div className='text-sm font-semibold text-white'>
              {market.name}
            </div>
            <div className='text-xs text-gray-400'>{market.symbol}</div>
          </div>
        </div>
      </td>

      {/* Token Price */}
      <td className='px-6 py-4 whitespace-nowrap'>
        <div className='text-sm font-mono text-white'>
          $
          {market.price.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
      </td>

      {/* R% (24h) */}
      <td className='px-6 py-4 whitespace-nowrap'>
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            market.change >= 0
              ? 'bg-green-500/20 text-green-400'
              : 'bg-red-500/20 text-red-400'
          }`}
        >
          {market.change >= 0 ? '↑' : '↓'} {Math.abs(market.change)}%
        </span>
      </td>

      {/* Volatility */}
      <td className='px-6 py-4 whitespace-nowrap'>
        <VolatilityIndicator level={market.volatility} />
      </td>

      {/* Unlock Status */}
      <td className='px-6 py-4 whitespace-nowrap'>
        <div className='w-full'>
          <div className='flex items-center justify-between mb-1'>
            <span className='text-xs text-gray-400'>
              {market.unlockProgress}%
            </span>
          </div>
          <div className='w-full bg-gray-800 rounded-full h-2'>
            <div
              className='bg-blue-500 h-2 rounded-full transition-all'
              style={{ width: `${market.unlockProgress}%` }}
            />
          </div>
        </div>
      </td>

      {/* Actions */}
      <td className='px-6 py-4 whitespace-nowrap text-right'>
        <div className='flex items-center justify-end gap-2'>
          <button className='px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-white text-sm rounded-lg transition-colors'>
            👁️ View
          </button>
          <button className='px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg transition-colors'>
            🎲 Bet
          </button>
        </div>
      </td>
    </tr>
  )
}

// 波动率指示器
const VolatilityIndicator = ({ level }) => {
  const config = {
    High: { color: 'text-red-400', bg: 'bg-red-500/20', dots: 3 },
    Medium: { color: 'text-yellow-400', bg: 'bg-yellow-500/20', dots: 2 },
    Low: { color: 'text-green-400', bg: 'bg-green-500/20', dots: 1 },
  }

  const { color, bg, dots } = config[level] || config.Medium

  return (
    <div className='flex items-center gap-2'>
      <span className={`text-xs font-medium ${color}`}>{level}</span>
      <div className='flex gap-0.5'>
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className={`w-1 h-3 rounded-full ${i < dots ? bg : 'bg-gray-800'}`}
          />
        ))}
      </div>
    </div>
  )
}

// ============================================
// 4. 分页组件
// ============================================
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pages = [...Array(totalPages)].map((_, i) => i + 1)

  return (
    <div className='flex items-center justify-center gap-2 mt-6'>
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className='px-3 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed'
      >
        ←
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            currentPage === page
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className='px-3 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed'
      >
        →
      </button>
    </div>
  )
}

// ============================================
// 5. 右侧信息卡组件
// ============================================
const SidebarCards = ({ collapsed, setCollapsed }) => {
  const toggleCollapse = (key) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className='space-y-4 sticky top-20'>
      {/* A) Top-3 Unlock */}
      <CollapsibleCard
        title='🏆 Top-3 Unlock (0.5 USDC)'
        collapsed={collapsed.unlock}
        onToggle={() => toggleCollapse('unlock')}
      >
        <TopUnlockContent />
      </CollapsibleCard>

      {/* B) Ticket Status */}
      <CollapsibleCard
        title='🎫 Ticket Status'
        collapsed={collapsed.ticket}
        onToggle={() => toggleCollapse('ticket')}
      >
        <TicketStatusContent />
      </CollapsibleCard>

      {/* C) Arena */}
      <CollapsibleCard
        title='⚔️ Arena'
        collapsed={collapsed.arena}
        onToggle={() => toggleCollapse('arena')}
      >
        <ArenaContent />
      </CollapsibleCard>

      {/* D) AI Insight */}
      <CollapsibleCard
        title='🤖 AI Insight'
        collapsed={collapsed.ai}
        onToggle={() => toggleCollapse('ai')}
      >
        <AIInsightContent />
      </CollapsibleCard>
    </div>
  )
}

// 可折叠卡片组件
const CollapsibleCard = ({ title, children, collapsed, onToggle }) => {
  return (
    <div className='bg-gray-900 rounded-lg border border-gray-800 overflow-hidden'>
      <button
        onClick={onToggle}
        className='w-full px-6 py-4 flex items-center justify-between text-white hover:bg-gray-800 transition-colors'
      >
        <h3 className='text-lg font-semibold'>{title}</h3>
        <span className='text-gray-400'>{collapsed ? '▼' : '▲'}</span>
      </button>
      {!collapsed && <div className='px-6 pb-6'>{children}</div>}
    </div>
  )
}

// Top-3 Unlock 内容
const TopUnlockContent = () => {
  const top3 = [
    { id: 1, name: 'Project Alpha', progress: 95 },
    { id: 2, name: 'Beta Token', progress: 80 },
    { id: 3, name: 'Gamma Protocol', progress: 60 },
  ]

  return (
    <div className='space-y-3'>
      {top3.map((item, index) => (
        <div key={item.id} className='bg-gray-800 rounded-lg p-3'>
          <div className='flex items-center justify-between mb-2'>
            <div className='flex items-center gap-2'>
              <span className='w-6 h-6 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-xs font-bold text-white'>
                #{index + 1}
              </span>
              <span className='text-sm text-white'>{item.name}</span>
            </div>
            <button className='px-2 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded'>
              Unlock
            </button>
          </div>
          <div className='w-full bg-gray-700 rounded-full h-1.5'>
            <div
              className='bg-blue-500 h-1.5 rounded-full'
              style={{ width: `${item.progress}%` }}
            />
          </div>
          <div className='text-xs text-gray-400 mt-1'>{item.progress}%</div>
        </div>
      ))}
      <div className='text-sm text-gray-400 mt-3'>
        💡 Unlock Top-3 to earn rewards
      </div>
    </div>
  )
}

// Ticket Status 内容
const TicketStatusContent = () => {
  const statuses = [
    { label: 'Minted', count: 5, active: false },
    { label: 'Armed', count: 3, active: true },
    { label: 'Triggered', count: 1, active: false },
    { label: 'Used', count: 2, active: false },
    { label: 'Expired', count: 0, active: false },
  ]

  return (
    <div className='space-y-4'>
      <div className='grid grid-cols-2 gap-3'>
        {statuses.map((status) => (
          <div
            key={status.label}
            className={`bg-gray-800 rounded-lg p-3 ${
              status.active ? 'ring-2 ring-green-500' : ''
            }`}
          >
            <div className='text-xs text-gray-400'>{status.label}</div>
            <div className='text-lg font-bold text-white mt-1'>
              {status.count}
              {status.active && <span className='text-green-400 ml-1'>✓</span>}
            </div>
          </div>
        ))}
      </div>

      <div className='bg-green-500/10 border border-green-500/30 rounded-lg p-3 text-sm text-green-400'>
        ⚡ 3 tickets armed and ready!
      </div>

      <button className='w-full bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg text-sm transition-colors'>
        Manage Tickets
      </button>
    </div>
  )
}

// Arena 内容
const ArenaContent = () => {
  return (
    <div className='space-y-4'>
      <div className='bg-gray-800 rounded-lg p-4'>
        <div className='flex items-center justify-between mb-3'>
          <span className='px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full'>
            ● Match in Progress
          </span>
          <span className='font-mono text-white text-sm'>02:34:12</span>
        </div>

        <div className='grid grid-cols-3 gap-3 text-center'>
          <div>
            <div className='text-xs text-gray-400 mb-1'>Win Rate</div>
            <div className='text-lg font-bold text-green-400'>68%</div>
          </div>
          <div>
            <div className='text-xs text-gray-400 mb-1'>Total Battles</div>
            <div className='text-lg font-bold text-white'>24</div>
          </div>
          <div>
            <div className='text-xs text-gray-400 mb-1'>Rank</div>
            <div className='text-lg font-bold text-yellow-400'>#142</div>
          </div>
        </div>
      </div>

      <button className='w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-lg font-semibold transition-all'>
        🎮 Enter Arena
      </button>
    </div>
  )
}

// AI Insight 内容
const AIInsightContent = () => {
  return (
    <div className='space-y-4'>
      <div className='relative'>
        <div className='w-32 h-32 mx-auto'>
          <svg className='transform -rotate-90 w-32 h-32'>
            <circle
              cx='64'
              cy='64'
              r='56'
              stroke='currentColor'
              strokeWidth='8'
              fill='none'
              className='text-gray-800'
            />
            <circle
              cx='64'
              cy='64'
              r='56'
              stroke='currentColor'
              strokeWidth='8'
              fill='none'
              strokeDasharray={`${2 * Math.PI * 56 * 0.72} ${2 * Math.PI * 56}`}
              className='text-blue-500'
            />
          </svg>
          <div className='absolute inset-0 flex items-center justify-center'>
            <span className='text-3xl font-bold text-white'>72%</span>
          </div>
        </div>
      </div>

      <div className='bg-green-500/10 border border-green-500/30 rounded-lg p-3'>
        <div className='flex items-center gap-2 mb-1'>
          <span className='text-green-400 text-lg'>📈</span>
          <span className='text-green-400 font-semibold'>Bullish Signal</span>
        </div>
      </div>

      <div>
        <div className='flex items-center justify-between mb-2'>
          <span className='text-sm text-gray-400'>Confidence</span>
          <span className='text-sm text-blue-400 font-semibold'>72%</span>
        </div>
        <div className='w-full bg-gray-800 rounded-full h-2'>
          <div
            className='bg-blue-500 h-2 rounded-full'
            style={{ width: '72%' }}
          />
        </div>
      </div>

      <div className='bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 text-sm text-yellow-400'>
        ⚠️ Medium volatility detected
      </div>

      <button className='w-full bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg text-sm transition-colors'>
        📊 View Full Analysis
      </button>
    </div>
  )
}

// ============================================
// 6. 加载和空状态组件
// ============================================
const LoadingState = () => {
  return (
    <div className='bg-gray-900 rounded-lg border border-gray-800 p-12'>
      <div className='flex flex-col items-center justify-center space-y-4'>
        <div className='w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin' />
        <p className='text-gray-400'>Loading markets...</p>
      </div>
    </div>
  )
}

const EmptyState = ({ onClear }) => {
  return (
    <div className='bg-gray-900 rounded-lg border border-gray-800 p-12'>
      <div className='flex flex-col items-center justify-center space-y-4'>
        <div className='text-6xl'>🔍</div>
        <h3 className='text-xl font-semibold text-white'>No markets found</h3>
        <p className='text-gray-400 text-center'>
          Try adjusting your search or filters
        </p>
        <button
          onClick={onClear}
          className='px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors'
        >
          Clear Filters
        </button>
      </div>
    </div>
  )
}

// ============================================
// 7. Toast 通知容器
// ============================================
const ToastContainer = () => {
  const [toasts, setToasts] = useState([])

  // 示例：可以通过 Context 或状态管理来添加 toast
  useEffect(() => {
    // 模拟钱包连接成功通知
    const timer = setTimeout(() => {
      setToasts([
        {
          id: 1,
          type: 'success',
          message: '✅ Wallet connected successfully',
        },
      ])
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className='fixed top-4 right-4 z-50 space-y-2'>
      {toasts.map((toast) => (
        <Toast key={toast.id} type={toast.type} message={toast.message} />
      ))}
    </div>
  )
}

const Toast = ({ type, message }) => {
  const config = {
    success: 'bg-green-500/20 border-green-500/50 text-green-400',
    error: 'bg-red-500/20 border-red-500/50 text-red-400',
    warning: 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400',
    info: 'bg-blue-500/20 border-blue-500/50 text-blue-400',
  }

  return (
    <div
      className={`px-4 py-3 rounded-lg border ${config[type]} backdrop-blur-sm animate-slide-in-right`}
    >
      {message}
    </div>
  )
}

// ============================================
// 导出主组件
// ============================================
export default MarketsPage
