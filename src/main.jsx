import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { GoeyToaster } from 'goey-toast'
import './index.css'
import './App.css'
import 'goey-toast/styles.css'
import router from './router.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoeyToaster position='top-right' />
    <RouterProvider router={router} />
  </StrictMode>,
)
