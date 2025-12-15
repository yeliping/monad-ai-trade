'use client'

export default function SidebarCards({ collapsed, setCollapsed }) {
  const toggleCollapse = (key) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className='space-y-4 sticky top-20'>
      {/* Top-3 Unlock */}
      <CollapsibleCard
        title='🏆 Top-3 Unlock (0.5 USDC)'
        collapsed={collapsed.unlock}
        onToggle={() => toggleCollapse('unlock')}
      >
        <TopUnlockContent />
      </CollapsibleCard>

      {/* Ticket Status */}
      <CollapsibleCard
        title='🎫 Ticket Status'
        collapsed={collapsed.ticket}
        onToggle={() => toggleCollapse('ticket')}
      >
        <TicketStatusContent />
      </CollapsibleCard>

      {/* Arena */}
      <CollapsibleCard
        title='⚔️ Arena'
        collapsed={collapsed.arena}
        onToggle={() => toggleCollapse('arena')}
      >
        <ArenaContent />
      </CollapsibleCard>

      {/* AI Insight */}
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

function CollapsibleCard({ title, children, collapsed, onToggle }) {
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

function TopUnlockContent() {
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
            <button className='px-2 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded transition-colors'>
              Unlock
            </button>
          </div>
          <div className='w-full bg-gray-700 rounded-full h-1.5'>
            <div
              className='bg-blue-500 h-1.5 rounded-full transition-all'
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

function TicketStatusContent() {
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

function ArenaContent() {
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

function AIInsightContent() {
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
            className='bg-blue-500 h-2 rounded-full transition-all'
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
