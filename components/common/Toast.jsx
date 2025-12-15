'use client'

import { useState, useEffect } from 'react'

export default function ToastContainer() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    const timer = setTimeout(() => {
      // setToasts([
      //   { id: 1, type: 'success', message: '✅ Wallet connected successfully' },
      // ])
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className='fixed top-4 right-4 z-50 space-y-2'>
      {toasts.map((toast) => (
        <Toast key={toast.id} type={toast.type} message={toast.message} />
      ))}
    </div>
  )
}

function Toast({ type, message }) {
  const config = {
    success: 'bg-green-500/20 border-green-500/50 text-green-400',
    error: 'bg-red-500/20 border-red-500/50 text-red-400',
    warning: 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400',
    info: 'bg-blue-500/20 border-blue-500/50 text-blue-400',
  }

  return (
    <div
      className={`px-4 py-3 rounded-lg border ${config[type]} backdrop-blur-sm animate-slide-in-right`}
    >
      {message}
    </div>
  )
}
