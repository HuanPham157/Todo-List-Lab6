import React from 'react'
import { createRoot } from 'react-dom/client'
import { getCrashlytics } from 'firebase/crashlytics'
import App from './App.jsx'
import { app } from './lib/firebase.js'
import './styles.css'

if (app) {
  getCrashlytics(app, { appVersion: import.meta.env.VITE_APP_VERSION })
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
