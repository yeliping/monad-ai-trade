'use client'

export default function SettlementSkeleton({ onBack }) {
  return (
    <div className='min-h-screen bg-gray-950 text-white p-4'>
      <div className='max-w-4xl mx-auto'>
        {/* 顶部导航 */}
        <div className='flex items-center justify-between mb-6'>
          <div className='h-6 w-40 bg-gray-800 rounded animate-pulse'></div>

          <div className='h-10 w-24 bg-gray-800 rounded animate-pulse'></div>
        </div>

        {/* 骨架屏 */}
        <div className='space-y-4'>
          {/* 状态卡片 */}
          <div className='bg-gray-800/50 border border-gray-700 rounded-xl p-6'>
            <div className='flex items-start justify-between mb-6'>
              <div className='flex items-center gap-3'>
                <div className='w-12 h-12 bg-gray-700 rounded-full animate-pulse'></div>
                <div>
                  <div className='h-8 w-32 bg-gray-700 rounded animate-pulse mb-2'></div>
                  <div className='h-4 w-24 bg-gray-700 rounded animate-pulse'></div>
                </div>
              </div>
              <div className='h-10 w-32 bg-gray-700 rounded-full animate-pulse'></div>
            </div>
            <div className='bg-gray-900/50 rounded-lg p-4 border border-gray-700'>
              <div className='h-4 w-24 bg-gray-700 rounded animate-pulse mb-2'></div>
              <div className='h-10 w-48 bg-gray-700 rounded animate-pulse'></div>
            </div>
          </div>

          {/* 两列卡片 */}
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
            {[1, 2].map((i) => (
              <div
                key={i}
                className='bg-gray-800/50 border border-gray-700 rounded-xl p-5'
              >
                <div className='h-6 w-40 bg-gray-700 rounded animate-pulse mb-4'></div>
                <div className='space-y-3'>
                  {[1, 2, 3, 4, 5].map((j) => (
                    <div key={j} className='flex items-center justify-between'>
                      <div className='h-4 w-24 bg-gray-700 rounded animate-pulse'></div>
                      <div className='h-4 w-32 bg-gray-700 rounded animate-pulse'></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 价格卡片 */}
          <div className='bg-gray-800/50 border border-gray-700 rounded-xl p-5'>
            <div className='h-6 w-48 bg-gray-700 rounded animate-pulse mb-4'></div>
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className='bg-gray-900/50 rounded-lg p-4 border border-gray-700'
                >
                  <div className='h-4 w-20 bg-gray-700 rounded animate-pulse mb-3'></div>
                  <div className='h-8 w-32 bg-gray-700 rounded animate-pulse mb-2'></div>
                  <div className='h-3 w-28 bg-gray-700 rounded animate-pulse mb-2'></div>
                  <div className='h-3 w-24 bg-gray-700 rounded animate-pulse'></div>
                </div>
              ))}
            </div>
          </div>

          {/* 验证信息卡片 */}
          <div className='bg-gray-800/50 border border-gray-700 rounded-xl p-5'>
            <div className='h-6 w-40 bg-gray-700 rounded animate-pulse mb-4'></div>
            <div className='space-y-3'>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className='flex items-center justify-between'>
                  <div className='h-4 w-32 bg-gray-700 rounded animate-pulse'></div>
                  <div className='h-4 w-40 bg-gray-700 rounded animate-pulse'></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
