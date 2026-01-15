import React from 'react'
import { RouterProvider } from 'react-router-dom'
import Router from './Routes/Router'
import { Toaster } from 'react-hot-toast';

function App() {
  return (
     <div>
        <Toaster />
        <RouterProvider router={Router} />
      </div>
  )
}

export default App