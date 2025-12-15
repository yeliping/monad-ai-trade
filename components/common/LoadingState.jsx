export default function LoadingState() {
  return (
    <div className='bg-gray-900 rounded-lg border border-gray-800 p-12'>
      <div className='flex flex-col items-center justify-center space-y-4'>
        <div className='w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin' />
        <p className='text-gray-400'>Loading markets...</p>
      </div>
    </div>
  )
}
