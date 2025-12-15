'use client'

import { useState, useEffect } from 'react'
import BetModalHeader from './BetModalHeader'
import BetModalLeft from './BetModalLeft'
import BetModalRight from './BetModalRight'
import TransactionStatus from './TransactionStatus'

export default function BetPredictModal({ isOpen, onClose, market, mode }) {
  // 表单数据
  const [formData, setFormData] = useState({
    direction: 'Long',
    timeframe: '1h',
    amount: '',
    slippage: '0.5',
    agreedToRisks: false,
  })

  // 钱包和交易状态
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const [transactionStep, setTransactionStep] = useState('idle')
  const [txHash, setTxHash] = useState('')

  // 结算时间
  const [settlementTime, setSettlementTime] = useState(null)

  // AI 助手显示状态
  const [showAIAssistant, setShowAIAssistant] = useState(true)

  // 余额数据（实际应从钱包获取）
  const balance = 1234.56

  // 计算结算时间
  useEffect(() => {
    if (isOpen) {
      const now = new Date()
      const timeframeMinutes = {
        '1m': 1,
        '5m': 5,
        '15m': 15,
        '1h': 60,
        '4h': 240,
        '1d': 1440,
      }
      now.setMinutes(now.getMinutes() + timeframeMinutes[formData.timeframe])
      setSettlementTime(now)
    }
  }, [isOpen, formData.timeframe])

  // 模拟 AI 推荐
  const aiRecommendation = {
    direction: 'Long',
    probability: 72,
    confidence: 68,
    factors: [
      'Positive on-chain metrics',
      'Strong institutional accumulation',
      'Breaking key resistance level',
      'Bullish sentiment analysis',
    ],
    risks: [
      'High regulatory uncertainty',
      'Potential market manipulation',
      'Liquidity risks in volatile markets',
    ],
  }

  // 计算费用和预估
  const fee = parseFloat(formData.amount || '0') * 0.002
  const estimatedPayout = parseFloat(formData.amount || '0') * 1.95
  const worstPrice =
    market.price * (formData.direction === 'Long' ? 1.005 : 0.995)

  // 表单验证
  const isFormValid =
    parseFloat(formData.amount || '0') > 0 &&
    parseFloat(formData.amount || '0') <= balance &&
    formData.agreedToRisks &&
    isWalletConnected

  // 更新表单数据
  const updateFormData = (updates) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  // 提交交易
  const handleSubmit = async () => {
    if (!isWalletConnected) {
      setIsWalletConnected(true)
      return
    }

    // 模拟交易流程
    setTransactionStep('approve')
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setTransactionStep('sign')
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setTransactionStep('broadcasting')
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setTransactionStep('confirming')
    setTxHash('0x' + Math.random().toString(36).substring(2, 15))
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setTransactionStep('success')
  }

  // 重试交易
  const handleRetry = () => {
    setTransactionStep('idle')
    setTxHash('')
  }

  // 查看详情
  const handleViewDetails = () => {
    console.log('View details')
    onClose()
  }

  // 继续下注
  const handleContinue = () => {
    setFormData({
      direction: 'Long',
      timeframe: '1h',
      amount: '',
      slippage: '0.5',
      agreedToRisks: false,
    })
    setTransactionStep('idle')
    setTxHash('')
  }

  // AI 推荐应用
  const handleApplyAIRecommendation = (direction) => {
    updateFormData({ direction })
  }

  if (!isOpen) return null

  // 交易进行中或完成时显示状态页
  if (transactionStep !== 'idle') {
    return (
      <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm'>
        <div className='bg-gray-900 rounded-xl border border-gray-800 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto'>
          <TransactionStatus
            step={transactionStep}
            txHash={txHash}
            mode={mode}
            direction={formData.direction}
            amount={formData.amount}
            timeframe={formData.timeframe}
            settlementTime={settlementTime}
            onRetry={handleRetry}
            onViewDetails={handleViewDetails}
            onContinue={handleContinue}
            onClose={onClose}
          />
        </div>
      </div>
    )
  }

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4'>
      <div className='bg-gray-900 rounded-xl border border-gray-800 w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col'>
        {/* 顶栏组件 */}
        <BetModalHeader market={market} mode={mode} onClose={onClose} />

        {/* 底部内容区 - 左右分栏 */}
        <div className='flex-1 overflow-y-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-5 gap-4 p-4'>
            {/* 左侧：主要操作区 */}
            <div className='lg:col-span-3'>
              <BetModalLeft
                mode={mode}
                formData={formData}
                balance={balance}
                fee={fee}
                estimatedPayout={mode === 'Bet' ? estimatedPayout : undefined}
                worstPrice={worstPrice}
                settlementTime={settlementTime}
                isWalletConnected={isWalletConnected}
                isFormValid={isFormValid}
                onFormDataChange={updateFormData}
                onSubmit={handleSubmit}
              />
            </div>

            {/* 右侧：AI 模块 */}
            <div className='lg:col-span-2'>
              <BetModalRight
                show={showAIAssistant}
                recommendation={aiRecommendation}
                onClose={() => setShowAIAssistant(false)}
                onShow={() => setShowAIAssistant(true)}
                onApplyRecommendation={handleApplyAIRecommendation}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
