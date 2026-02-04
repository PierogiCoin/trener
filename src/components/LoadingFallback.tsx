import { Sparkle } from '@phosphor-icons/react'

export function LoadingFallback() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center animate-fade-in space-y-4">
        <div className="flex justify-center">
          <Sparkle 
            size={32} 
            weight="fill" 
            className="text-primary animate-spin" 
            style={{ animationDuration: '2s' }} 
          />
        </div>
        <p className="text-sm text-muted-foreground">Ładowanie...</p>
      </div>
    </div>
  )
}

export function ComponentLoader() {
  return (
    <div className="w-full h-32 flex items-center justify-center">
      <Sparkle 
        size={24} 
        weight="fill" 
        className="text-primary animate-spin" 
        style={{ animationDuration: '2s' }} 
      />
    </div>
  )
}
