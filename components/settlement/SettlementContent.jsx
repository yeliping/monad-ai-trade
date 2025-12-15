'use client'

export default function SettlementContent({ data, onCopy, onExplorerClick }) {
  // 状态配置
  const getStatusConfig = () => {
    const configs = {
      Pending: {
        icon: '⏳',
        label: 'Pending',
        color: 'text-yellow-400',
        bg: 'bg-yellow-500/10',
        border: 'border-yellow-500/30',
      },
      Settling: {
        icon: '⚙️',
        label: 'Settling',
        color: 'text-blue-400',
        bg: 'bg-blue-500/10',
        border: 'border-blue-500/30',
      },
      Settled: {
        icon: '✅',
        label: 'Settled',
        color: 'text-green-400',
        bg: 'bg-green-500/10',
        border: 'border-green-500/30',
      },
      Failed: {
        icon: '❌',
        label: 'Failed',
        color: 'text-red-400',
        bg: 'bg-red-500/10',
        border: 'border-red-500/30',
      },
      Refunded: {
        icon: '🔄',
        label: 'Refunded',
        color: 'text-purple-400',
        bg: 'bg-purple-500/10',
        border: 'border-purple-500/30',
      },
    }
    return configs[data.status] || configs.Pending
  }

  // 结果配置
  const getResultConfig = () => {
    if (data.result === 'Win') {
      return {
        icon: '🎉',
        label: 'You Won!',
        color: 'text-green-400',
        amount: data.netPayout,
        amountLabel: 'Net Payout',
      }
    }
    if (data.result === 'Lose') {
      return {
        icon: '😔',
        label: 'You Lost',
        color: 'text-red-400',
        amount: 0,
        amountLabel: 'Payout',
      }
    }
    if (data.result === 'Refund') {
      return {
        icon: '🔄',
        label: 'Refunded',
        color: 'text-purple-400',
        amount: data.refundAmount || data.stake,
        amountLabel: 'Refund Amount',
      }
    }
    return null
  }

  const statusConfig = getStatusConfig()
  const resultConfig = getResultConfig()

  // 价格变化计算
  const priceChange = data.finalPrice - data.entryPrice
  const priceChangePercent = ((priceChange / data.entryPrice) * 100).toFixed(2)

  return (
    <div className='space-y-4'>
      {/* ========== 1. 状态总览卡片 ========== */}
      <div
        className={`${statusConfig.bg} border ${statusConfig.border} rounded-xl p-6`}
      >
        <div className='flex items-start justify-between mb-6'>
          <div className='flex items-center gap-3'>
            <div className='text-4xl'>{statusConfig.icon}</div>
            <div>
              <div className={`text-2xl font-bold ${statusConfig.color}`}>
                {statusConfig.label}
              </div>
              {data.settledAt ? (
                <div className='text-sm text-gray-400 mt-1'>
                  {data.settledAt.toLocaleString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              ) : (
                <div className='text-sm text-gray-400 mt-1'>Waiting...</div>
              )}
            </div>
          </div>

          {resultConfig && (
            <div
              className={`px-4 py-2 rounded-full ${resultConfig.color} bg-gray-900/50 border border-gray-700 font-bold`}
            >
              {resultConfig.icon} {resultConfig.label}
            </div>
          )}
        </div>

        {resultConfig && (
          <div className='bg-gray-900/50 rounded-lg p-4 border border-gray-700'>
            <div className='text-sm text-gray-400 mb-1'>
              {resultConfig.amountLabel}
            </div>
            <div
              className={`text-4xl font-bold ${resultConfig.color} font-mono`}
            >
              {resultConfig.amount.toFixed(2)} {data.currency}
            </div>
          </div>
        )}
      </div>

      {/* ========== 2. 订单摘要 + 金额明细（合并） ========== */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
        {/* 订单摘要 */}
        <div className='bg-gray-800/50 border border-gray-700 rounded-xl p-5'>
          <h3 className='text-lg font-bold text-white mb-4 flex items-center gap-2'>
            📋 Order Summary
          </h3>

          <div className='space-y-3'>
            <div className='flex items-center justify-between'>
              <span className='text-gray-400'>Market:</span>
              <span className='text-white font-semibold'>{data.pair}</span>
            </div>

            <div className='flex items-center justify-between'>
              <span className='text-gray-400'>Direction:</span>
              <span
                className={`font-bold flex items-center gap-1 ${
                  data.direction === 'Long' ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {data.direction === 'Long' ? '📈' : '📉'} {data.direction}
              </span>
            </div>

            <div className='flex items-center justify-between'>
              <span className='text-gray-400'>Stake:</span>
              <span className='text-white font-mono font-semibold'>
                {data.stake} {data.currency}
              </span>
            </div>

            <div className='flex items-center justify-between'>
              <span className='text-gray-400'>Start:</span>
              <span className='text-white text-sm'>
                {data.startTime.toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>

            <div className='flex items-center justify-between'>
              <span className='text-gray-400'>Expiry:</span>
              <span className='text-white text-sm'>
                {data.expiryTime.toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>

            <div className='flex items-center justify-between pt-3 border-t border-gray-700'>
              <span className='text-gray-400'>Order ID:</span>
              <button
                onClick={() => onCopy(data.orderId, 'Order ID')}
                className='flex items-center gap-2 text-[#2b7fff] hover:text-[#1a5fd9] transition-colors font-mono text-sm'
              >
                {data.orderId.slice(0, 12)}...
                <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z'
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* 金额明细 */}
        <div className='bg-gray-800/50 border border-gray-700 rounded-xl p-5'>
          <h3 className='text-lg font-bold text-white mb-4 flex items-center gap-2'>
            💰 Amount Details
          </h3>

          <div className='space-y-3'>
            <div className='flex items-center justify-between'>
              <span className='text-gray-400'>Stake:</span>
              <span className='text-white font-mono'>
                {data.stake.toFixed(2)} {data.currency}
              </span>
            </div>

            {data.fees > 0 && (
              <div className='flex items-center justify-between'>
                <span className='text-gray-400'>Fees:</span>
                <span className='text-white font-mono'>
                  {data.fees.toFixed(2)} {data.currency}
                </span>
              </div>
            )}

            {data.grossPayout > 0 && (
              <div className='flex items-center justify-between'>
                <span className='text-gray-400'>Gross Payout:</span>
                <span className='text-white font-mono'>
                  {data.grossPayout.toFixed(2)} {data.currency}
                </span>
              </div>
            )}

            <div className='flex items-center justify-between pt-3 border-t border-gray-700'>
              <span className='text-white font-semibold'>
                {resultConfig ? resultConfig.amountLabel : 'Net Amount'}:
              </span>
              <span
                className={`font-mono font-bold text-lg ${
                  resultConfig ? resultConfig.color : 'text-white'
                }`}
              >
                {(resultConfig ? resultConfig.amount : data.netPayout).toFixed(
                  2,
                )}{' '}
                {data.currency}
              </span>
            </div>

            <div className='bg-gray-900/50 rounded-lg p-3 border border-gray-700'>
              <p className='text-xs text-gray-400 leading-relaxed'>
                All amounts displayed in {data.currency} with 2 decimal
                precision.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ========== 3. 价格结算卡片（Chainlink） ========== */}
      <div className='bg-gray-800/50 border border-gray-700 rounded-xl p-5'>
        <h3 className='text-lg font-bold text-white mb-4 flex items-center gap-2'>
          📊 Price Settlement (Chainlink Oracle)
        </h3>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4'>
          {/* Entry Price */}
          <div className='bg-gray-900/50 rounded-lg p-4 border border-gray-700'>
            <div className='text-xs text-gray-400 uppercase tracking-wide mb-2'>
              Entry Price
            </div>
            <div className='text-2xl font-bold text-white font-mono mb-2'>
              $
              {data.entryPrice.toLocaleString('en-US', {
                minimumFractionDigits: 2,
              })}
            </div>
            <div className='text-xs text-gray-500 mb-2'>
              {data.entryUpdatedAt.toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </div>
            <button
              onClick={() => onCopy(data.entryRoundId, 'Entry Round ID')}
              className='flex items-center gap-1 text-xs text-[#2b7fff] hover:text-[#1a5fd9] transition-colors'
            >
              Round: {data.entryRoundId.slice(0, 10)}...
              <svg
                className='w-3 h-3'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z'
                />
              </svg>
            </button>
          </div>

          {/* Price Change */}
          <div className='flex items-center justify-center bg-gray-900/50 rounded-lg p-4 border border-gray-700'>
            <div className='text-center'>
              <div
                className={`text-3xl font-bold mb-1 ${
                  priceChange >= 0 ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {priceChange >= 0 ? '↑' : '↓'}
              </div>
              <div
                className={`text-xl font-bold font-mono ${
                  priceChange >= 0 ? 'text-green-400' : 'text-red-400'
                }`}
              >
                ${Math.abs(priceChange).toFixed(2)}
              </div>
              <div
                className={`text-sm ${
                  priceChange >= 0 ? 'text-green-400' : 'text-red-400'
                }`}
              >
                ({priceChangePercent >= 0 ? '+' : ''}
                {priceChangePercent}%)
              </div>
            </div>
          </div>

          {/* Final Price */}
          <div className='bg-gray-900/50 rounded-lg p-4 border border-gray-700'>
            <div className='text-xs text-gray-400 uppercase tracking-wide mb-2'>
              Final Price
            </div>
            <div className='text-2xl font-bold text-white font-mono mb-2'>
              $
              {data.finalPrice.toLocaleString('en-US', {
                minimumFractionDigits: 2,
              })}
            </div>
            <div className='text-xs text-gray-500 mb-2'>
              {data.finalUpdatedAt.toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </div>
            <button
              onClick={() => onCopy(data.finalRoundId, 'Final Round ID')}
              className='flex items-center gap-1 text-xs text-[#2b7fff] hover:text-[#1a5fd9] transition-colors'
            >
              Round: {data.finalRoundId.slice(0, 10)}...
              <svg
                className='w-3 h-3'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z'
                />
              </svg>
            </button>
          </div>
        </div>

        {/* 说明 */}
        <div className='bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 mb-3'>
          <div className='flex items-start gap-2'>
            <svg
              className='w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
              />
            </svg>
            <p className='text-xs text-gray-300 leading-relaxed'>
              Settlement uses the most recent Chainlink price update before
              expiry. Data sourced from decentralized oracle networks for
              fairness.
            </p>
          </div>
        </div>

        {/* Staleness Warning */}
        {data.stalenessTriggered && (
          <div className='bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3'>
            <div className='flex items-start gap-2'>
              <svg
                className='w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
                />
              </svg>
              <div>
                <div className='text-sm font-semibold text-yellow-400 mb-1'>
                  Price Update Delay
                </div>
                <p className='text-xs text-gray-300'>
                  Oracle update exceeded{' '}
                  {Math.floor(data.stalenessSeconds / 60)} minutes. Waiting for
                  fresh data...
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========== 4. 可验证信息卡片 ========== */}
      <div className='bg-gray-800/50 border border-gray-700 rounded-xl p-5'>
        <h3 className='text-lg font-bold text-white mb-4 flex items-center gap-2'>
          🔍 Verification Info
        </h3>

        <div className='space-y-3'>
          {/* Chainlink Feed */}
          <div className='flex items-center justify-between'>
            <span className='text-gray-400'>Chainlink Feed:</span>
            <span className='text-white font-semibold'>
              {data.chainlinkFeed}
            </span>
          </div>

          <div className='flex items-center justify-between'>
            <span className='text-gray-400'>Feed Address:</span>
            <div className='flex items-center gap-2'>
              <button
                onClick={() => onCopy(data.feedAddress, 'Feed Address')}
                className='text-[#2b7fff] hover:text-[#1a5fd9] transition-colors font-mono text-sm'
              >
                {data.feedAddress.slice(0, 6)}...{data.feedAddress.slice(-4)}
              </button>
              <button
                onClick={() =>
                  onExplorerClick(
                    `https://etherscan.io/address/${data.feedAddress}`,
                    'feed',
                  )
                }
                className='text-gray-400 hover:text-white transition-colors'
              >
                <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className='flex items-center justify-between'>
            <span className='text-gray-400'>Network:</span>
            <span className='text-white font-semibold'>{data.network}</span>
          </div>

          {data.settlementTxHash && (
            <div className='flex items-center justify-between'>
              <span className='text-gray-400'>Settlement Tx:</span>
              <div className='flex items-center gap-2'>
                <button
                  onClick={() =>
                    onCopy(data.settlementTxHash, 'Transaction Hash')
                  }
                  className='text-[#2b7fff] hover:text-[#1a5fd9] transition-colors font-mono text-sm'
                >
                  {data.settlementTxHash.slice(0, 6)}...
                  {data.settlementTxHash.slice(-4)}
                </button>
                <button
                  onClick={() =>
                    onExplorerClick(
                      `https://etherscan.io/tx/${data.settlementTxHash}`,
                      'tx',
                    )
                  }
                  className='text-gray-400 hover:text-white transition-colors'
                >
                  <svg
                    className='w-4 h-4'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}

          <div className='flex items-center justify-between'>
            <span className='text-gray-400'>Contract:</span>
            <div className='flex items-center gap-2'>
              <button
                onClick={() => onCopy(data.contractAddress, 'Contract Address')}
                className='text-[#2b7fff] hover:text-[#1a5fd9] transition-colors font-mono text-sm'
              >
                {data.contractAddress.slice(0, 6)}...
                {data.contractAddress.slice(-4)}
              </button>
              <button
                onClick={() =>
                  onExplorerClick(
                    `https://etherscan.io/address/${data.contractAddress}`,
                    'contract',
                  )
                }
                className='text-gray-400 hover:text-white transition-colors'
              >
                <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
