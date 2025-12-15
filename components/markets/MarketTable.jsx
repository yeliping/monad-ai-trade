'use client'

import { useState } from 'react'
import Link from 'next/link'
import BetPredictModal from '@/components/modals/BetPredictModal'

export default function MarketTable({ markets }) {
  return (
    <div className='bg-gray-900 rounded-xl border border-gray-800 overflow-hidden'>
      <div className='overflow-x-auto'>
        <table className='w-full'>
          <thead className='bg-gray-800/50 border-b border-gray-700'>
            <tr>
              <th className='px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                Market
              </th>
              <th className='px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                Price
              </th>
              <th className='px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                24h Change
              </th>
              <th className='px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                Volatility
              </th>
              <th className='px-6 py-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                Unlock Progress
              </th>
              <th className='px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider'>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-800'>
            {markets.map((market) => (
              <MarketRow key={market.id} market={market} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function MarketRow({ market }) {
  const [showModal, setShowModal] = useState(false)
  const [modalMode, setModalMode] = useState('Bet')

  const handleBetClick = () => {
    setModalMode('Bet')
    setShowModal(true)
  }

  const handlePredictClick = () => {
    setModalMode('Predict')
    setShowModal(true)
  }

  return (
    <>
      <tr className='hover:bg-gray-800/50 transition-colors'>
        <td className='px-6 py-4 whitespace-nowrap'>
          <div className='flex items-center gap-3'>
            <div className='w-10 h-10 bg-gradient-to-br from-[#2b7fff] to-[#1a5fd9] rounded-full flex items-center justify-center text-xl shadow-lg shadow-[#2b7fff]/20'>
              {market.icon}
            </div>
            <div>
              <div className='flex items-center gap-2'>
                <span className='text-white font-semibold'>{market.name}</span>
                {market.hot && (
                  <span className='text-xs bg-red-500 text-white px-2 py-0.5 rounded-full font-bold'>
                    🔥 HOT
                  </span>
                )}
              </div>
              <span className='text-sm text-gray-400'>{market.symbol}</span>
            </div>
          </div>
        </td>

        <td className='px-6 py-4 whitespace-nowrap text-right'>
          <span className='text-white font-mono font-semibold'>
            $
            {market.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
        </td>

        <td className='px-6 py-4 whitespace-nowrap text-right'>
          <span
            className={`inline-flex items-center gap-1 font-semibold ${
              market.change >= 0 ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {market.change >= 0 ? '↑' : '↓'} {Math.abs(market.change)}%
          </span>
        </td>

        <td className='px-6 py-4 whitespace-nowrap text-center'>
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
              market.volatility === 'High'
                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                : market.volatility === 'Medium'
                ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                : 'bg-green-500/20 text-green-400 border border-green-500/30'
            }`}
          >
            {market.volatility}
          </span>
        </td>

        <td className='px-6 py-4 whitespace-nowrap'>
          <div className='flex items-center justify-center gap-2'>
            <div className='w-24 h-2 bg-gray-700 rounded-full overflow-hidden'>
              <div
                className='h-full bg-gradient-to-r from-[#2b7fff] to-[#1a5fd9] rounded-full transition-all duration-300'
                style={{ width: `${market.unlockProgress}%` }}
              />
            </div>
            <span className='text-sm text-gray-400 font-mono'>
              {market.unlockProgress}%
            </span>
          </div>
        </td>

        <td className='px-6 py-4 whitespace-nowrap text-right'>
          <div className='flex items-center justify-end gap-2'>
            <Link
              href={`/markets/${market.id}`}
              className='px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-white text-sm rounded-lg transition-colors font-medium'
            >
              View
            </Link>
            <button
              onClick={handlePredictClick}
              className='px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded-lg transition-colors font-semibold'
            >
              🔮 Predict
            </button>
          </div>
        </td>
      </tr>

      <BetPredictModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        market={market}
        mode={modalMode}
      />
    </>
  )
}
