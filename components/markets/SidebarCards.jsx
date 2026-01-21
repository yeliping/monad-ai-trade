'use client'

import { useEffect, useState } from 'react'

const mockTopUnlock = [
  {
    marketId: 'mock-top-1',
    tokenName: 'Project Alpha',
    unlockProgressPct: 95,
    unlockCostUsdc: 0.5,
  },
  {
    marketId: 'mock-top-2',
    tokenName: 'Beta Token',
    unlockProgressPct: 80,
    unlockCostUsdc: 0.5,
  },
  {
    marketId: 'mock-top-3',
    tokenName: 'Gamma Protocol',
    unlockProgressPct: 60,
    unlockCostUsdc: 0.5,
  },
]

const mockTicketSummary = {
  minted: 5,
  armedActive: 3,
  triggered: 1,
  used: 2,
  expired: 0,
  readyCount: 3,
}

const mockArena = {
  status: 'in_progress',
  timeRemaining: '02:34:12',
  winRatePct: 68,
  totalBattles: 24,
  rank: 142,
}

const mockInsight = {
  signal: 'bullish',
  confidencePct: 72,
  volatilityLevel: 'medium',
  description: 'Medium volatility detected',
  recommendation: 'Consider scaling into top movers with tight risk.',
}

export default function SidebarCards({ collapsed, setCollapsed }) {
  const apiBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001'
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
        <TopUnlockContent apiBaseUrl={apiBaseUrl} />
      </CollapsibleCard>

      {/* Ticket Status */}
      <CollapsibleCard
        title='🎫 Ticket Status'
        collapsed={collapsed.ticket}
        onToggle={() => toggleCollapse('ticket')}
      >
        <TicketStatusContent apiBaseUrl={apiBaseUrl} />
      </CollapsibleCard>

      {/* Arena */}
      <CollapsibleCard
        title='⚔️ Arena'
        collapsed={collapsed.arena}
        onToggle={() => toggleCollapse('arena')}
      >
        <ArenaContent apiBaseUrl={apiBaseUrl} />
      </CollapsibleCard>

      {/* AI Insight */}
      <CollapsibleCard
        title='🤖 AI Insight'
        collapsed={collapsed.ai}
        onToggle={() => toggleCollapse('ai')}
      >
        <AIInsightContent apiBaseUrl={apiBaseUrl} />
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

function TopUnlockContent({ apiBaseUrl }) {
  const [top3, setTop3] = useState(mockTopUnlock)
  const [unlockingId, setUnlockingId] = useState(null)

  useEffect(() => {
    const loadTopUnlock = async () => {
      try {
        const response = await fetch(`${apiBaseUrl}/markets/top-unlock`, {
          cache: 'no-store',
        })
        if (!response.ok) return
        const payload = await response.json()
        if (Array.isArray(payload?.data) && payload.data.length > 0) {
          setTop3(payload.data)
        }
      } catch {
        setTop3(mockTopUnlock)
      }
    }

    loadTopUnlock()
  }, [apiBaseUrl])

  const handleUnlock = async (marketId) => {
    if (!marketId) return
    try {
      setUnlockingId(marketId)
      const response = await fetch(`${apiBaseUrl}/markets/unlock`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ marketId }),
      })
      if (!response.ok) return
      await response.json()
    } catch {
      // Keep silent and allow retry.
    } finally {
      setUnlockingId(null)
    }
  }

  return (
    <div className='space-y-3'>
      {top3.map((item, index) => (
        <div key={item.marketId} className='bg-gray-800 rounded-lg p-3'>
          <div className='flex items-center justify-between mb-2'>
            <div className='flex items-center gap-2'>
              <span className='w-6 h-6 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-xs font-bold text-white'>
                #{index + 1}
              </span>
              <span className='text-sm text-white'>{item.tokenName}</span>
            </div>
            <button
              onClick={() => handleUnlock(item.marketId)}
              disabled={unlockingId === item.marketId}
              className='px-2 py-1 bg-green-600 hover:bg-green-700 text-white text-xs rounded transition-colors disabled:opacity-60'
            >
              Unlock
            </button>
          </div>
          <div className='w-full bg-gray-700 rounded-full h-1.5'>
            <div
              className='bg-blue-500 h-1.5 rounded-full transition-all'
              style={{ width: `${item.unlockProgressPct}%` }}
            />
          </div>
          <div className='text-xs text-gray-400 mt-1'>
            {item.unlockProgressPct}%
          </div>
        </div>
      ))}
      <div className='text-sm text-gray-400 mt-3'>
        💡 Unlock Top-3 to earn rewards
      </div>
    </div>
  )
}

function TicketStatusContent({ apiBaseUrl }) {
  const [summary, setSummary] = useState(mockTicketSummary)

  useEffect(() => {
    const loadTicketSummary = async () => {
      try {
        const response = await fetch(`${apiBaseUrl}/tickets/me`, {
          cache: 'no-store',
        })
        if (!response.ok) return
        const payload = await response.json()
        if (payload?.data?.summary) {
          setSummary(payload.data.summary)
        }
      } catch {
        setSummary(mockTicketSummary)
      }
    }

    loadTicketSummary()
  }, [apiBaseUrl])

  const statuses = [
    { label: 'Minted', count: summary.minted, active: false },
    { label: 'Armed', count: summary.armedActive, active: summary.armedActive },
    { label: 'Triggered', count: summary.triggered, active: false },
    { label: 'Used', count: summary.used, active: false },
    { label: 'Expired', count: summary.expired, active: false },
  ]

  const readyCount =
    summary.readyCount ?? summary.armedActive ?? mockTicketSummary.readyCount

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
        ⚡ {readyCount} tickets armed and ready!
      </div>

      <button className='w-full bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg text-sm transition-colors'>
        Manage Tickets
      </button>
    </div>
  )
}

function ArenaContent({ apiBaseUrl }) {
  const [arena, setArena] = useState(mockArena)

  useEffect(() => {
    const loadArena = async () => {
      try {
        const response = await fetch(`${apiBaseUrl}/arena/me`, {
          cache: 'no-store',
        })
        if (!response.ok) return
        const payload = await response.json()
        if (payload?.data) {
          setArena(payload.data)
        }
      } catch {
        setArena(mockArena)
      }
    }

    loadArena()
  }, [apiBaseUrl])

  const statusLabel =
    arena.status === 'in_progress' ? '● Match in Progress' : '● Ready'
  return (
    <div className='space-y-4'>
      <div className='bg-gray-800 rounded-lg p-4'>
        <div className='flex items-center justify-between mb-3'>
          <span className='px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full'>
            {statusLabel}
          </span>
          <span className='font-mono text-white text-sm'>
            {arena.timeRemaining}
          </span>
        </div>

        <div className='grid grid-cols-3 gap-3 text-center'>
          <div>
            <div className='text-xs text-gray-400 mb-1'>Win Rate</div>
            <div className='text-lg font-bold text-green-400'>
              {arena.winRatePct}%
            </div>
          </div>
          <div>
            <div className='text-xs text-gray-400 mb-1'>Total Battles</div>
            <div className='text-lg font-bold text-white'>
              {arena.totalBattles}
            </div>
          </div>
          <div>
            <div className='text-xs text-gray-400 mb-1'>Rank</div>
            <div className='text-lg font-bold text-yellow-400'>
              #{arena.rank}
            </div>
          </div>
        </div>
      </div>

      <button className='w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-lg font-semibold transition-all'>
        🎮 Enter Arena
      </button>
    </div>
  )
}

function AIInsightContent({ apiBaseUrl }) {
  const [insight, setInsight] = useState(mockInsight)

  useEffect(() => {
    const loadInsight = async () => {
      try {
        const response = await fetch(`${apiBaseUrl}/insights/home`, {
          cache: 'no-store',
        })
        if (!response.ok) return
        const payload = await response.json()
        if (payload?.data) {
          setInsight(payload.data)
        }
      } catch {
        setInsight(mockInsight)
      }
    }

    loadInsight()
  }, [apiBaseUrl])

  const confidencePct =
    typeof insight.confidencePct === 'number'
      ? insight.confidencePct
      : mockInsight.confidencePct
  const signalLabel =
    insight.signal === 'bullish'
      ? 'Bullish Signal'
      : insight.signal === 'bearish'
      ? 'Bearish Signal'
      : 'Neutral Signal'
  const volatilityLabel =
    insight.volatilityLevel === 'high'
      ? 'High volatility detected'
      : insight.volatilityLevel === 'low'
      ? 'Low volatility detected'
      : 'Medium volatility detected'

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
              strokeDasharray={`${
                2 * Math.PI * 56 * (confidencePct / 100)
              } ${2 * Math.PI * 56}`}
              className='text-blue-500'
            />
          </svg>
          <div className='absolute inset-0 flex items-center justify-center'>
            <span className='text-3xl font-bold text-white'>
              {confidencePct}%
            </span>
          </div>
        </div>
      </div>

      <div className='bg-green-500/10 border border-green-500/30 rounded-lg p-3'>
        <div className='flex items-center gap-2 mb-1'>
          <span className='text-green-400 text-lg'>📈</span>
          <span className='text-green-400 font-semibold'>{signalLabel}</span>
        </div>
      </div>

      <div>
        <div className='flex items-center justify-between mb-2'>
          <span className='text-sm text-gray-400'>Confidence</span>
          <span className='text-sm text-blue-400 font-semibold'>
            {confidencePct}%
          </span>
        </div>
        <div className='w-full bg-gray-800 rounded-full h-2'>
          <div
            className='bg-blue-500 h-2 rounded-full transition-all'
            style={{ width: `${confidencePct}%` }}
          />
        </div>
      </div>

      <div className='bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 text-sm text-yellow-400'>
        ⚠️ {insight.description || volatilityLabel}
      </div>

      <button className='w-full bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg text-sm transition-colors'>
        📊 View Full Analysis
      </button>
    </div>
  )
}
