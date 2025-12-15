'use client'

export default function TransactionStatus({
  step,
  txHash,
  mode,
  direction,
  amount,
  timeframe,
  settlementTime,
  onRetry,
  onViewDetails,
  onContinue,
  onClose,
}) {
  const getStepInfo = () => {
    switch (step) {
      case 'approve':
        return {
          icon: '⏳',
          title: 'Approve Token',
          description: 'Please approve USDC spending in your wallet',
          color: 'text-[#2b7fff]',
        }
      case 'sign':
        return {
          icon: '✍️',
          title: 'Sign Transaction',
          description: 'Confirm the transaction in your wallet',
          color: 'text-[#2b7fff]',
        }
      case 'broadcasting':
        return {
          icon: '📡',
          title: 'Broadcasting',
          description: 'Sending transaction to network...',
          color: 'text-[#2b7fff]',
        }
      case 'confirming':
        return {
          icon: '⏱️',
          title: 'Confirming',
          description: 'Waiting for network confirmation...',
          color: 'text-yellow-400',
        }
      case 'success':
        return {
          icon: '✅',
          title: 'Success!',
          description: `Your ${mode.toLowerCase()} has been submitted`,
          color: 'text-green-400',
        }
      case 'failed':
        return {
          icon: '❌',
          title: 'Transaction Failed',
          description: 'The transaction was rejected or failed',
          color: 'text-red-400',
        }
      default:
        return {
          icon: '⏳',
          title: 'Processing',
          description: 'Please wait...',
          color: 'text-gray-400',
        }
    }
  }

  const stepInfo = getStepInfo()

  return (
    <div className='p-6'>
      {/* 状态图标 */}
      <div className='text-center mb-6'>
        <div className='text-6xl mb-4 animate-bounce'>{stepInfo.icon}</div>
        <h3 className={`text-2xl font-bold ${stepInfo.color} mb-2`}>
          {stepInfo.title}
        </h3>
        <p className='text-gray-400'>{stepInfo.description}</p>
      </div>

      {/* 加载动画 */}
      {['approve', 'sign', 'broadcasting', 'confirming'].includes(step) && (
        <div className='flex justify-center mb-6'>
          <div className='w-12 h-12 border-4 border-[#2b7fff] border-t-transparent rounded-full animate-spin'></div>
        </div>
      )}

      {/* 交易哈希 */}
      {txHash && (
        <div className='bg-gray-800 rounded-lg p-4 mb-6 border border-gray-700'>
          <div className='text-sm text-gray-400 mb-2 font-semibold'>
            Transaction Hash
          </div>
          <div className='flex items-center justify-between gap-3'>
            <span className='font-mono text-white text-sm break-all'>
              {txHash}
            </span>
            <a
              href={`https://etherscan.io/tx/${txHash}`}
              target='_blank'
              rel='noopener noreferrer'
              className='text-[#2b7fff] hover:text-[#1a5fd9] text-sm whitespace-nowrap flex-shrink-0 font-medium'
            >
              View →
            </a>
          </div>
        </div>
      )}

      {/* 成功详情 */}
      {step === 'success' && (
        <div className='space-y-4 mb-6'>
          <div className='bg-gray-800 rounded-lg p-4 border border-gray-700'>
            <h4 className='text-sm font-semibold text-white mb-3 uppercase tracking-wide'>
              Order Details
            </h4>
            <div className='space-y-2 text-sm'>
              <div className='flex justify-between items-center'>
                <span className='text-gray-400'>Direction:</span>
                <span
                  className={`font-bold flex items-center gap-1 ${
                    direction === 'Long'
                      ? 'text-green-400'
                      : direction === 'Short'
                      ? 'text-red-400'
                      : 'text-yellow-400'
                  }`}
                >
                  {direction === 'Long'
                    ? '📈'
                    : direction === 'Short'
                    ? '📉'
                    : '➡️'}{' '}
                  {direction}
                </span>
              </div>
              <div className='flex justify-between items-center'>
                <span className='text-gray-400'>Amount:</span>
                <span className='text-white font-mono font-semibold'>
                  {amount} USDC
                </span>
              </div>
              <div className='flex justify-between items-center'>
                <span className='text-gray-400'>Timeframe:</span>
                <span className='text-white font-semibold'>{timeframe}</span>
              </div>
              <div className='flex justify-between items-center'>
                <span className='text-gray-400'>Settlement:</span>
                <span className='text-white text-xs'>
                  {settlementTime?.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className='bg-[#2b7fff]/10 border border-[#2b7fff]/30 rounded-lg p-4 text-center'>
            <div className='text-sm text-[#2b7fff] mb-2 font-semibold'>
              📱 Want to get notified?
            </div>
            <button className='text-sm text-[#2b7fff] hover:text-[#1a5fd9] underline font-medium'>
              Enable Settlement Alerts
            </button>
          </div>
        </div>
      )}

      {/* 操作按钮 */}
      <div className='space-y-2'>
        {step === 'success' && (
          <>
            <button
              onClick={onViewDetails}
              className='w-full bg-[#2b7fff] hover:bg-[#1a5fd9] text-white py-3 rounded-lg font-semibold transition-all shadow-lg shadow-[#2b7fff]/30'
            >
              📊 View Position Details
            </button>
            <button
              onClick={onContinue}
              className='w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg font-semibold transition-colors'
            >
              🔄 Place Another {mode}
            </button>
            <button
              onClick={onClose}
              className='w-full bg-gray-900 hover:bg-gray-800 text-gray-400 py-3 rounded-lg transition-colors'
            >
              Close
            </button>
          </>
        )}

        {step === 'failed' && (
          <>
            <button
              onClick={onRetry}
              className='w-full bg-[#2b7fff] hover:bg-[#1a5fd9] text-white py-3 rounded-lg font-semibold transition-all shadow-lg shadow-[#2b7fff]/30'
            >
              🔄 Retry Transaction
            </button>
            <button
              onClick={onClose}
              className='w-full bg-gray-800 hover:bg-gray-700 text-gray-400 py-3 rounded-lg transition-colors'
            >
              Cancel
            </button>
            <div className='text-center text-sm text-gray-400 mt-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3'>
              💡 <span className='font-semibold'>Tips:</span> Try increasing
              slippage or gas price
            </div>
          </>
        )}

        {['approve', 'sign', 'broadcasting', 'confirming'].includes(step) && (
          <button
            onClick={onClose}
            className='w-full bg-gray-900 hover:bg-gray-800 text-gray-400 py-3 rounded-lg transition-colors'
          >
            Cancel & Close
          </button>
        )}
      </div>
    </div>
  )
}
