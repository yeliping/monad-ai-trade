'use client'

export default function BetModalHeader({ market, mode, onClose }) {
  return (
    <div className='border-b border-gray-800 p-4 bg-gray-900/50 backdrop-blur-sm'>
      <div className='flex items-start justify-between mb-3'>
        <div className='flex items-center gap-2.5'>
          {/* Logo */}
          <div className='w-9 h-9 bg-gradient-to-br from-[#2b7fff] to-[#1a5fd9] rounded-full flex items-center justify-center text-lg shadow-lg shadow-[#2b7fff]/20'>
            {market.icon}
          </div>

          {/* 市场信息 */}
          <div>
            <div className='flex items-center gap-1.5'>
              <h2 className='text-base font-bold text-white'>{market.name}</h2>
              <span className='text-gray-400 text-xs'>{market.symbol}</span>
            </div>
            <div className='flex items-center gap-2 mt-0.5'>
              <span className='text-sm font-mono text-white'>
                $
                {market.price.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
              <span
                className={`text-xs font-semibold flex items-center gap-0.5 ${
                  market.change >= 0 ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {market.change >= 0 ? '↑' : '↓'} {Math.abs(market.change)}%
              </span>
            </div>
          </div>
        </div>

        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className='text-gray-400 hover:text-white transition-colors p-1'
          aria-label='Close modal'
        >
          <svg
            className='w-5 h-5'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M6 18L18 6M6 6l12 12'
            />
          </svg>
        </button>
      </div>

      {/* 标签栏 */}
      <div className='flex items-center gap-2 flex-wrap'>
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
            mode === 'Bet'
              ? 'bg-[#2b7fff]/20 text-[#2b7fff] border border-[#2b7fff]/30'
              : 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
          }`}
        >
          ✓ {mode} Mode
        </span>

        <span
          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
            market.volatility === 'High'
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : market.volatility === 'Medium'
              ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
              : 'bg-green-500/20 text-green-400 border border-green-500/30'
          }`}
        >
          ▲ {market.volatility} Volatility
        </span>

        <button className='text-xs text-[#2b7fff] hover:text-[#1a5fd9] font-medium transition-colors flex items-center gap-1'>
          📋 Rules
        </button>
      </div>
    </div>
  )
}
