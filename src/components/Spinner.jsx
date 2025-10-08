import React from 'react'

const Spinner = () => {
  return (
       <div className="flex flex-col items-center justify-center h-[100vh] w-[100vw] overflow-hidden gap-4">
              <div className="spinner w-12 h-12 border-4 border-dashed border-blue-500 rounded-full animate-spin"></div>
              <p className="loading text-blue-500 text-lg font-medium">Loading....</p>
       </div>

  )
}

export default Spinner
