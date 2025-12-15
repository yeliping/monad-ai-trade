'use client'

export default function BetModalRight({
  show,
  recommendation,
  onClose,
  onShow,
  onApplyRecommendation,
}) {
  if (!show) {
    return (
      <div className='sticky top-0'>
        <button
          onClick={onShow}
          className='w-full bg-gradient-to-br from-[#2b7fff] to-[#1a5fd9] hover:from-[#1a5fd9] hover:to-[#0d4bb8] text-white py-3 rounded-lg transition-all shadow-lg shadow-[#2b7fff]/30 hover:shadow-[#2b7fff]/50 font-semibold text-sm'
        >
          🤖 Show AI Assistant
        </button>
      </div>
    )
  }

  return (
    <div className='sticky top-0'>
      <div className='bg-gradient-to-br from-[#2b7fff]/10 to-purple-500/10 border border-[#2b7fff]/30 rounded-lg p-4 shadow-lg'>
        {/* 头部 */}
        <div className='flex items-start justify-between mb-3'>
          <div className='flex items-center gap-1.5'>
            <span className='text-xl'>🤖</span>
            <h3 className='text-sm font-bold text-white'>AI Assistant</h3>
          </div>
          <button
            onClick={onClose}
            className='text-gray-400 hover:text-white transition-colors p-0.5'
            aria-label='Close AI Assistant'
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
                d='M6 18L18 6M6 6l12 12'
              />
            </svg>
          </button>
        </div>

        <div className='space-y-3'>
          {/* AI 建议 */}
          <div className='bg-gray-900/70 rounded-lg p-3 border border-gray-700'>
            <div className='flex items-center justify-between mb-1.5'>
              <span
                className={`text-sm font-bold flex items-center gap-1.5 ${
                  recommendation.direction === 'Long'
                    ? 'text-green-400'
                    : recommendation.direction === 'Short'
                    ? 'text-red-400'
                    : 'text-yellow-400'
                }`}
              >
                {recommendation.direction === 'Long'
                  ? '📈'
                  : recommendation.direction === 'Short'
                  ? '📉'
                  : '➡️'}
                {recommendation.direction}
              </span>
            </div>
            <div className='flex items-end justify-between'>
              <div>
                <div className='text-2xl font-bold text-white mb-0.5'>
                  {recommendation.probability}%
                </div>
                <div className='text-xs text-gray-400'>
                  Confidence: {recommendation.confidence}%
                </div>
              </div>
              <div className='w-14 h-14 relative'>
                <svg className='w-full h-full transform -rotate-90'>
                  <circle
                    cx='28'
                    cy='28'
                    r='24'
                    stroke='currentColor'
                    strokeWidth='5'
                    fill='none'
                    className='text-gray-700'
                  />
                  <circle
                    cx='28'
                    cy='28'
                    r='24'
                    stroke='currentColor'
                    strokeWidth='5'
                    fill='none'
                    strokeDasharray={`${2 * Math.PI * 24}`}
                    strokeDashoffset={`${
                      2 * Math.PI * 24 * (1 - recommendation.probability / 100)
                    }`}
                    className={
                      recommendation.direction === 'Long'
                        ? 'text-green-400'
                        : recommendation.direction === 'Short'
                        ? 'text-red-400'
                        : 'text-yellow-400'
                    }
                    strokeLinecap='round'
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* 关键因素 */}
          <div>
            <div className='text-xs font-semibold text-gray-300 mb-2 flex items-center gap-1.5'>
              <span>✓</span> Key Factors:
            </div>
            <div className='space-y-1.5'>
              {recommendation.factors.map((factor, index) => (
                <div
                  key={index}
                  className='flex items-start gap-1.5 text-xs bg-gray-900/50 rounded-lg p-2 border border-gray-700'
                >
                  <span className='text-[#2b7fff] mt-0.5 flex-shrink-0 text-xs'>
                    ✓
                  </span>
                  <span className='text-gray-300 leading-relaxed'>
                    {factor}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 风险提示 */}
          <div>
            <div className='text-xs font-semibold text-yellow-400 mb-2 flex items-center gap-1.5'>
              <span>▲</span> Risks:
            </div>
            <div className='space-y-1.5'>
              {recommendation.risks.map((risk, index) => (
                <div
                  key={index}
                  className='flex items-start gap-1.5 text-xs bg-yellow-500/10 rounded-lg p-2 border border-yellow-500/30'
                >
                  <span className='text-yellow-400 mt-0.5 flex-shrink-0 text-xs'>
                    !
                  </span>
                  <span className='text-gray-300 leading-relaxed'>{risk}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 快捷操作按钮 */}
          <div className='pt-2.5 border-t border-gray-700 space-y-1.5'>
            <button
              onClick={() => onApplyRecommendation(recommendation.direction)}
              className='w-full px-3 py-2 bg-[#2b7fff] hover:bg-[#1a5fd9] text-white text-xs rounded-lg transition-all font-semibold shadow-lg shadow-[#2b7fff]/20'
            >
              💡 Follow AI
            </button>
            <div className='grid grid-cols-2 gap-1.5'>
              <button className='px-2 py-1.5 bg-gray-800 hover:bg-gray-700 text-white text-[10px] rounded-lg transition-colors font-medium'>
                🔄 Timeframe
              </button>
              <button className='px-2 py-1.5 bg-gray-800 hover:bg-gray-700 text-white text-[10px] rounded-lg transition-colors font-medium'>
                ⚡ Aggressive
              </button>
            </div>
            <button className='w-full px-2 py-1.5 bg-gray-800 hover:bg-gray-700 text-white text-[10px] rounded-lg transition-colors font-medium'>
              🛡️ Conservative
            </button>
          </div>

          {/* 免责声明 */}
          <div className='text-[10px] text-gray-500 leading-relaxed bg-gray-900/50 rounded-lg p-2 border border-gray-700'>
            <span className='font-semibold text-gray-400'>Disclaimer:</span> AI
            predictions are based on historical data. Not financial advice.
          </div>
        </div>
      </div>
    </div>
  )
}
