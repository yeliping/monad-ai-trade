'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const [selectedNetwork, setSelectedNetwork] = useState('Ethereum')

  return (
    <header className='w-full bg-gray-900 border-b border-gray-800 sticky top-0 z-50'>
      <nav className='container mx-auto px-4 h-16 flex items-center justify-between'>
        {/* 左侧：Logo + 导航 */}
        <div className='flex items-center gap-8'>
          <Link href='/' className='flex items-center gap-2'>
            <div className='w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white'>
              C
            </div>
            <span className='text-xl font-bold text-white'>CRUX TRADE</span>
          </Link>

          <div className='hidden md:flex items-center gap-6'>
            <NavLink href='/markets' active>
              Markets
            </NavLink>
            <NavLink href='/ai'>AI</NavLink>
            <NavLink href='/ticket'>Ticket</NavLink>
            <NavLink href='/arena'>Arena</NavLink>
            <NavLink href='/settlement'>Settlement</NavLink>
          </div>
        </div>

        {/* 右侧：网络 + 钱包 */}
        <div className='flex items-center gap-4'>
          <NetworkSelector
            selected={selectedNetwork}
            onChange={setSelectedNetwork}
          />

          <button
            onClick={() => setIsWalletConnected(!isWalletConnected)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              isWalletConnected
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {isWalletConnected ? '0x742d...6c7F' : 'Connect Wallet'}
          </button>

          {isWalletConnected && (
            <button className='w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-white hover:bg-gray-700'>
              👤
            </button>
          )}
        </div>
      </nav>
    </header>
  )
}

function NavLink({ children, href, active }) {
  return (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors ${
        active
          ? 'text-white border-b-2 border-blue-500 pb-1'
          : 'text-gray-400 hover:text-white'
      }`}
    >
      {children}
    </Link>
  )
}

function NetworkSelector({ selected, onChange }) {
  const networks = ['Ethereum', 'BSC', 'Polygon', 'Arbitrum']

  return (
    <div className='relative'>
      <select
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className='appearance-none bg-gray-800 border border-gray-700 text-white px-4 py-2 pr-8 rounded-lg text-sm cursor-pointer hover:bg-gray-750 focus:outline-none focus:ring-2 focus:ring-blue-500'
      >
        {networks.map((network) => (
          <option key={network} value={network}>
            {network}
          </option>
        ))}
      </select>
      <div className='absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none'>
        <svg
          className='w-4 h-4 text-gray-400'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M19 9l-7 7-7-7'
          />
        </svg>
      </div>
    </div>
  )
}
