'use client'

export default function BetModalLeft({
  mode,
  formData,
  balance,
  fee,
  estimatedPayout,
  worstPrice,
  settlementTime,
  isWalletConnected,
  isFormValid,
  onFormDataChange,
  onSubmit,
}) {
  const timeframes = ['1m', '5m', '15m', '1h', '4h', '1d']
  const directions =
    mode === 'Predict' ? ['Long', 'Short', 'Neutral'] : ['Long', 'Short']
  const quickAmounts = ['25', '50', '100', 'MAX']

  const handleQuickAmount = (value) => {
    if (value === 'MAX') {
      onFormDataChange({ amount: balance.toString() })
    } else {
      onFormDataChange({ amount: value })
    }
  }

  const formatCountdown = () => {
    if (!settlementTime) return '--:--:--'
    const diff = settlementTime.getTime() - new Date().getTime()
    const hours = Math.floor(diff / 3600000)
    const minutes = Math.floor((diff % 3600000) / 60000)
    const seconds = Math.floor((diff % 60000) / 1000)
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <div className='space-y-4'>
      {/* 方向选择 */}
      <div className='bg-gray-800/50 rounded-lg p-3 border border-gray-700'>
        <label className='text-xs font-semibold text-gray-300 mb-2 block uppercase tracking-wide'>
          Direction Selection
        </label>
        <div className='grid grid-cols-3 gap-2'>
          {directions.map((dir) => (
            <button
              key={dir}
              onClick={() => onFormDataChange({ direction: dir })}
              className={`py-2 rounded-lg text-sm font-semibold transition-all ${
                formData.direction === dir
                  ? dir === 'Long'
                    ? 'bg-green-600 text-white ring-2 ring-green-400 shadow-lg shadow-green-600/30'
                    : dir === 'Short'
                    ? 'bg-red-600 text-white ring-2 ring-red-400 shadow-lg shadow-red-600/30'
                    : 'bg-yellow-600 text-white ring-2 ring-yellow-400 shadow-lg shadow-yellow-600/30'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {dir === 'Long' ? '📈' : dir === 'Short' ? '📉' : '➡️'} {dir}
            </button>
          ))}
        </div>
      </div>

      {/* 时间周期选择 */}
      <div className='bg-gray-800/50 rounded-lg p-3 border border-gray-700'>
        <label className='text-xs font-semibold text-gray-300 mb-2 block uppercase tracking-wide'>
          Timeframe
        </label>
        <div className='grid grid-cols-6 gap-1.5 mb-3'>
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => onFormDataChange({ timeframe: tf })}
              className={`py-1.5 rounded-lg text-xs font-medium transition-all ${
                formData.timeframe === tf
                  ? 'bg-[#2b7fff] text-white shadow-lg shadow-[#2b7fff]/30'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>

        {/* 结算时间 */}
        <div className='bg-gray-900/50 rounded-lg p-2.5 border border-gray-700'>
          <div className='flex items-center justify-between'>
            <div>
              <div className='text-[10px] text-gray-400 uppercase tracking-wide'>
                Settlement
              </div>
              <div className='text-xs font-mono text-white mt-0.5'>
                {settlementTime?.toLocaleString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
            </div>
            <div className='text-right'>
              <div className='text-xl font-mono text-[#2b7fff] font-bold'>
                {formatCountdown()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 金额输入 */}
      <div className='bg-gray-800/50 rounded-lg p-3 border border-gray-700'>
        <label className='text-xs font-semibold text-gray-300 mb-2 block uppercase tracking-wide'>
          Amount Input
        </label>

        {/* 金额输入框 */}
        <div className='relative mb-2'>
          <input
            type='number'
            value={formData.amount}
            onChange={(e) => onFormDataChange({ amount: e.target.value })}
            placeholder='0.00'
            className='w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2.5 text-white text-base font-mono focus:outline-none focus:ring-2 focus:ring-[#2b7fff] focus:border-transparent'
          />
          <div className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium'>
            USDC
          </div>
        </div>

        <div className='flex items-center justify-between mb-2 text-xs'>
          <span className='text-gray-400'>
            Balance:{' '}
            <span className='text-white font-mono'>
              {balance.toFixed(2)} USDC
            </span>
          </span>
          {parseFloat(formData.amount || '0') > balance && (
            <span className='text-red-400 font-semibold'>Insufficient</span>
          )}
        </div>

        {/* 快捷金额 */}
        <div className='grid grid-cols-4 gap-1.5 mb-3'>
          {quickAmounts.map((qa) => (
            <button
              key={qa}
              onClick={() => handleQuickAmount(qa)}
              className='py-1.5 bg-gray-700 hover:bg-gray-600 text-white text-xs rounded-lg transition-colors font-medium'
            >
              {qa}
            </button>
          ))}
        </div>

        {/* 滑点设置 */}
        <div className='mb-3'>
          <label className='text-[10px] font-semibold text-gray-400 mb-1.5 block uppercase tracking-wide'>
            Slippage Tolerance
          </label>
          <div className='grid grid-cols-3 gap-1.5'>
            {['0.1', '0.5', '1.0'].map((slip) => (
              <button
                key={slip}
                onClick={() => onFormDataChange({ slippage: slip })}
                className={`py-1.5 rounded-lg text-xs transition-all ${
                  formData.slippage === slip
                    ? 'bg-[#2b7fff] text-white shadow-lg shadow-[#2b7fff]/30'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {slip}%
              </button>
            ))}
          </div>
        </div>

        {/* 费用明细 */}
        <div className='bg-gray-900/50 rounded-lg p-2.5 space-y-1.5 text-xs border border-gray-700'>
          <div className='flex justify-between'>
            <span className='text-gray-400'>Trading Fee:</span>
            <span className='text-white font-mono'>{fee.toFixed(2)} USDC</span>
          </div>
          {estimatedPayout && (
            <div className='flex justify-between'>
              <span className='text-gray-400'>Est. Payout:</span>
              <span className='text-green-400 font-mono font-semibold'>
                {estimatedPayout.toFixed(2)} USDC
              </span>
            </div>
          )}
          <div className='flex justify-between'>
            <span className='text-gray-400'>Worst Price:</span>
            <span className='text-white font-mono text-xs'>
              $
              {worstPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className='flex justify-between pt-1.5 border-t border-gray-700'>
            <span className='text-gray-300 font-semibold'>Total Cost:</span>
            <span className='text-white font-mono font-bold'>
              {(parseFloat(formData.amount || '0') + fee).toFixed(2)} USDC
            </span>
          </div>
        </div>
      </div>

      {/* 规则与确认 */}
      <div className='bg-gray-800/50 rounded-lg p-3 border border-gray-700'>
        <label className='text-xs font-semibold text-gray-300 mb-2 block uppercase tracking-wide'>
          Rules & Confirmation
        </label>

        {/* 规则摘要 */}
        <div className='bg-gray-900/50 rounded-lg p-2.5 mb-2.5 text-xs border border-gray-700'>
          <p className='text-gray-300 leading-relaxed'>
            <span className='font-semibold text-white'>Settlement Rules:</span>{' '}
            The bet will be settled based on the index price at the end of the
            selected timeframe.
          </p>
        </div>

        {/* 风险确认 */}
        <label className='flex items-start gap-2.5 cursor-pointer bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-2.5 hover:bg-yellow-500/15 transition-colors'>
          <input
            type='checkbox'
            checked={formData.agreedToRisks}
            onChange={(e) =>
              onFormDataChange({ agreedToRisks: e.target.checked })
            }
            className='mt-0.5 w-4 h-4 rounded border-gray-600 text-[#2b7fff] focus:ring-[#2b7fff] focus:ring-offset-gray-900'
          />
          <div className='text-xs'>
            <div className='text-yellow-400 font-semibold mb-0.5'>
              ▲ I acknowledge the risks
            </div>
            <div className='text-gray-300 text-[10px] leading-relaxed'>
              Trading involves substantial risk and may result in loss of
              capital.
            </div>
          </div>
        </label>

        {/* 网络状态 */}
        <div className='flex items-center justify-between bg-gray-900/50 rounded-lg p-2 text-xs mt-2.5 border border-gray-700'>
          <span className='text-gray-400'>Network:</span>
          <div className='flex items-center gap-1.5'>
            <div className='w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse'></div>
            <span className='text-white font-medium text-xs'>✓ Ethereum</span>
          </div>
        </div>
      </div>

      {/* 提交按钮 */}
      <div className='space-y-2'>
        {!isWalletConnected ? (
          <button
            onClick={onSubmit}
            className='w-full bg-[#2b7fff] hover:bg-[#1a5fd9] text-white py-3 rounded-lg font-bold text-sm transition-all shadow-lg shadow-[#2b7fff]/30 hover:shadow-[#2b7fff]/50'
          >
            🔗 Connect Wallet
          </button>
        ) : (
          <button
            onClick={onSubmit}
            disabled={!isFormValid}
            className={`w-full py-3 rounded-lg font-bold text-sm transition-all ${
              isFormValid
                ? formData.direction === 'Long'
                  ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/30 hover:shadow-green-600/50'
                  : formData.direction === 'Short'
                  ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 hover:shadow-red-600/50'
                  : 'bg-yellow-600 hover:bg-yellow-700 text-white shadow-lg shadow-yellow-600/30 hover:shadow-yellow-600/50'
                : 'bg-gray-700 text-gray-400 cursor-not-allowed'
            }`}
          >
            Confirm Bet {formData.direction}
          </button>
        )}

        {isWalletConnected && (
          <div className='text-center text-xs text-gray-400'>
            {!formData.agreedToRisks && 'Please agree to the risk disclosure'}
            {parseFloat(formData.amount || '0') > balance &&
              'Insufficient balance'}
            {parseFloat(formData.amount || '0') === 0 &&
              'Enter amount to continue'}
          </div>
        )}
      </div>
    </div>
  )
}
