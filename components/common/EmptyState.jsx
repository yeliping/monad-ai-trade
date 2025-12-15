export default function EmptyState({ onClear }) {
  return (
    <div className='bg-gray-900 rounded-lg border border-gray-800 p-12'>
      <div className='flex flex-col items-center justify-center space-y-4'>
        <div className='text-6xl'>🔍</div>
        <h3 className='text-xl font-semibold text-white'>No markets found</h3>
        <p className='text-gray-400 text-center'>
          Try adjusting your search or filters
        </p>
        <button
          onClick={onClear}
          className='px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors'
        >
          Clear Filters
        </button>
      </div>
    </div>
  )
}
