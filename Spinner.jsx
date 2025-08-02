import React from 'react'

function Spinner() {
  return (
    <div className='flex flex-col items-center space-y-2'>
      <div className='spinner'></div>
      <p className='text-bg-gray-800 text-lg font-semibold'>loading....</p>
    </div>
  )
}

export default Spinner
