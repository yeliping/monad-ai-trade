'use client'

export default function SearchAndFilter({
  searchQuery,
  setSearchQuery,
  activeFilter,
  setActiveFilter,
  activeSortTab,
  setActiveSortTab,
}) {
  const filters = ['All', 'Mainstream', 'Meme', 'Creator', 'DeFi', 'Gaming']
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
        <div className='flex items-center gap-2 flex-wrap'>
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
        <div className='flex items-center gap-2 flex-wrap'>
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
