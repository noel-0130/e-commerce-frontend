import "./instrument"
import { createRoot } from 'react-dom/client'
import * as Sentry from "@sentry/react"
import { GoogleOAuthProvider } from "@react-oauth/google"
import App from './App.jsx'
import "bootstrap-icons/font/bootstrap-icons.css"
import "./App.css"
// main.jsx
import eruda from 'eruda'
if (import.meta.env.DEV) eruda.init()

createRoot(document.getElementById('root'), {
  onUncaughtError: Sentry.reactErrorHandler(),
  onCaughtError: Sentry.reactErrorHandler(),
  onRecoverableError: Sentry.reactErrorHandler(),
}).render(
  <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
    <App />
  </GoogleOAuthProvider>
)
