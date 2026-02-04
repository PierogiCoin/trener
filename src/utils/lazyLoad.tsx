import { lazy, ComponentType, LazyExoticComponent } from 'react'

/**
 * Utility function for lazy loading components with better error handling
 */
export function lazyLoad<T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>,
  fallback?: React.ReactNode
): LazyExoticComponent<T> {
  return lazy(() =>
    importFunc().catch((error) => {
      console.error('Error loading component:', error)
      // Return a fallback component on error
      return {
        default: (() => (
          <div className="p-4 text-center text-muted-foreground">
            Nie udało się załadować komponentu. Odśwież stronę.
          </div>
        )) as unknown as T,
      }
    })
  )
}

/**
 * Preload a component for better UX
 */
export function preloadComponent(importFunc: () => Promise<any>) {
  importFunc()
}
