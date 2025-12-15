'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import SettlementContent from './SettlementContent'
import SettlementSkeleton from './SettlementSkeleton'

export default function SettlementPage({ orderId: propOrderId }) {
  const router = useRouter()

  // 使用传入的 orderId 或默认值
  const orderId = propOrderId || 'ORD-12345678'

  // 状态管理
  const [orderData, setOrderData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [refreshing, setRefreshing] = useState(false)
  const [toast, setToast] = useState({ show: false, message: '' })

  // 获取订单数据
  const fetchOrderData = useCallback(
    async (showRefreshing = false) => {
      try {
        if (showRefreshing) setRefreshing(true)

        // 模拟 API 请求
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // 模拟数据
        const mockData = {
          orderId: orderId,
          status: 'Settled', // Pending / Settling / Settled / Failed / Refunded
          result: 'Win', // Win / Lose / Refund / null

          // 订单信息
          token: 'BTC',
          pair: 'BTC/USD',
          direction: 'Long',
          stake: 100,
          currency: 'USDC',
          startTime: new Date(Date.now() - 3600000),
          expiryTime: new Date(Date.now() - 60000),

          // 结算信息
          settledAt: new Date(),
          entryPrice: 43250.5,
          entryUpdatedAt: new Date(Date.now() - 3600000),
          entryRoundId: '18446744073709562891',
          finalPrice: 43680.2,
          finalUpdatedAt: new Date(Date.now() - 60000),
          finalRoundId: '18446744073709562892',

          // 金额明细
          fees: 2,
          grossPayout: 195,
          netPayout: 193,
          refundAmount: 0,

          // Staleness 检查
          stalenessTriggered: false,
          stalenessSeconds: 0,

          // 验证信息
          network: 'Ethereum Mainnet',
          chainlinkFeed: 'BTC / USD',
          feedAddress: '0xF4030086522a5bEEa4988F8cA5B36dbC97BeE88c',
          settlementTxHash:
            '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
          contractAddress: '0xabcdefabcdefabcdefabcdefabcdefabcdef1234',
        }

        setOrderData(mockData)
        setError(null)

        // 埋点：页面曝光
        trackEvent('settlement_page_view', {
          orderId: mockData.orderId,
          status: mockData.status,
        })
      } catch (err) {
        setError(err.message || 'Failed to load settlement data')
      } finally {
        setLoading(false)
        if (showRefreshing) setRefreshing(false)
      }
    },
    [orderId],
  )

  // 初始加载
  useEffect(() => {
    fetchOrderData()
  }, [fetchOrderData])

  // 自动轮询（Pending/Settling 状态）
  useEffect(() => {
    if (!orderData) return

    const shouldPoll = ['Pending', 'Settling'].includes(orderData.status)
    if (!shouldPoll) return

    const interval = setInterval(() => {
      fetchOrderData()
    }, 15000) // 15秒轮询

    return () => clearInterval(interval)
  }, [orderData, fetchOrderData])

  // 手动刷新
  const handleRefresh = () => {
    trackEvent('settlement_refresh_click', { orderId })
    fetchOrderData(true)
  }

  // 复制功能
  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text)
    showToast(`${type} copied!`)
    trackEvent(`copy_${type.toLowerCase().replace(/\s+/g, '_')}`, {
      orderId,
      value: text,
    })
  }

  // 外链点击
  const handleExplorerClick = (url, type) => {
    trackEvent('explorer_link_click', { orderId, type })
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  // Toast 提示
  const showToast = (message) => {
    setToast({ show: true, message })
    setTimeout(() => setToast({ show: false, message: '' }), 3000)
  }

  // 埋点
  const trackEvent = (eventName, params) => {
    console.log('📊 Track:', eventName, params)
  }

  // 加载中
  if (loading) {
    return <SettlementSkeleton onBack={() => router.back()} />
  }

  // 错误状态
  if (error) {
    return (
      <div className='min-h-screen bg-gray-950 text-white p-4'>
        <div className='max-w-4xl mx-auto'>
          <div className='bg-red-500/10 border border-red-500/30 rounded-xl p-8 text-center'>
            <div className='text-6xl mb-4'>❌</div>
            <h2 className='text-2xl font-bold text-red-400 mb-2'>
              Failed to Load
            </h2>
            <p className='text-gray-400 mb-6'>{error}</p>
            <button
              onClick={handleRefresh}
              className='px-6 py-3 bg-[#2b7fff] hover:bg-[#1a5fd9] rounded-lg font-semibold transition-all'
            >
              🔄 Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-gray-950 text-white p-4'>
      <div className='max-w-4xl mx-auto'>
        {/* 顶部导航 */}
        <div className='flex items-center justify-between mb-6'>
          <h1 className='text-xl font-bold text-center'>Settlement Details</h1>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className={`flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors ${
              refreshing ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <svg
              className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`}
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
              />
            </svg>
            Refresh
          </button>
        </div>

        {/* 主要内容 */}
        <SettlementContent
          data={orderData}
          onCopy={handleCopy}
          onExplorerClick={handleExplorerClick}
        />

        {/* Pending/Settling 提示 */}
        {['Pending', 'Settling'].includes(orderData.status) && (
          <div className='mt-6 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center'>
            <div className='flex items-center justify-center gap-2 text-yellow-400 font-semibold mb-2'>
              <div className='w-2 h-2 bg-yellow-400 rounded-full animate-pulse'></div>
              Settlement in Progress
            </div>
            <p className='text-sm text-gray-400'>
              Auto-refreshing every 15 seconds. Waiting for oracle
              finalization...
            </p>
          </div>
        )}
      </div>

      {/* Toast 提示 */}
      {toast.show && (
        <div className='fixed bottom-6 right-6 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 shadow-lg animate-fade-in z-50'>
          <div className='flex items-center gap-2'>
            <svg
              className='w-5 h-5 text-green-400'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M5 13l4 4L19 7'
              />
            </svg>
            <span className='text-white font-medium'>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  )
}
