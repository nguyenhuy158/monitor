import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { initAnalytics } from '@huyab/analytics'
import { Toaster } from 'sonner'

void initAnalytics()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Toaster position="bottom-center" richColors />
    <App />
  </React.StrictMode>,
)
