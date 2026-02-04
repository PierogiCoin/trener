import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from "react-error-boundary";
import { ThemeProvider } from "next-themes"
import "@github/spark/spark"
import { Toaster } from '@/components/ui/sonner'

import App from './App.tsx'
import { ErrorFallback } from './ErrorFallback.tsx'

import "./main.css"
import "./styles/theme.css"
import "./index.css"

// Register PWA Service Worker
import { registerSW } from 'virtual:pwa-register'

const updateSW = registerSW({
  onNeedRefresh() {
    // Show prompt to user to refresh for updates
    if (confirm('Nowa wersja aplikacji jest dostępna. Odświeżyć?')) {
      updateSW(true)
    }
  },
  onOfflineReady() {
    console.log('App ready to work offline')
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <>
          <App />
          <Toaster 
            position="top-right"
            expand={false}
            richColors
            closeButton
            toastOptions={{
              classNames: {
                toast: 'glass-effect elevated-2 border-l-4',
                title: 'font-semibold',
                description: 'text-sm opacity-90',
                actionButton: 'bg-primary text-primary-foreground hover:bg-primary/90',
                cancelButton: 'bg-muted text-muted-foreground hover:bg-muted/80',
                closeButton: 'bg-background hover:bg-muted',
                success: 'border-l-green-500',
                error: 'border-l-red-500',
                warning: 'border-l-yellow-500',
                info: 'border-l-blue-500',
              },
              duration: 4000,
            }}
          />
        </>
      </ErrorBoundary>
    </ThemeProvider>
  </StrictMode>
)
