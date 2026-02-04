import { Sparkle } from '@phosphor-icons/react'

export function LoadingFallback() {
  return (
    <div className="flex items-center justify-center py-16 min-h-[200px]" role="status" aria-label="Ładowanie">
      <div className="text-center animate-fade-in space-y-5">
        <div className="flex justify-center">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center pulse-glow">
            <Sparkle
              size={32}
              weight="fill"
              className="text-primary animate-subtle-bounce"
            />
          </div>
        </div>
        <p className="text-sm text-muted-foreground font-medium animate-pulse">
          Ładowanie…
        </p>
      </div>
    </div>
  )
}

export function ComponentLoader() {
  return (
    <div className="w-full h-32 flex items-center justify-center" role="status" aria-label="Ładowanie">
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center animate-pulse">
        <Sparkle
          size={24}
          weight="fill"
          className="text-primary animate-subtle-bounce"
        />
      </div>
    </div>
  )
}
