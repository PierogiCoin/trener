import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sphere } from '@/types'
import { 
  PersonSimpleRun, 
  Mountains, 
  Bicycle, 
  Leaf, 
  CurrencyBtc, 
  Hammer, 
  Lightning, 
  Heart 
} from '@phosphor-icons/react'

interface SphereCardProps {
  sphere: Sphere
  isSelected: boolean
  onClick: () => void
}

const ICON_MAP: Record<string, any> = {
  PersonRunning: PersonSimpleRun,
  Mountain: Mountains,
  Bicycle,
  Leaf,
  CurrencyBtc,
  Hammer,
  Lightning,
  Heart
}

export function SphereCard({ sphere, isSelected, onClick }: SphereCardProps) {
  const Icon = ICON_MAP[sphere.icon] || Heart

  return (
    <Card 
      className={`sphere-card perspective-card cursor-pointer relative overflow-hidden border-2 group transform-gpu ${
        isSelected 
          ? 'ring-4 ring-offset-2 border-transparent shadow-floating animate-scale-in holographic-border' 
          : 'border-border hover:border-primary/40 hover:shadow-lifted'
      }`}
      style={{
        ...(isSelected && { '--tw-ring-color': sphere.color } as React.CSSProperties)
      }}
      onClick={onClick}
    >
      {sphere.coverImage && (
        <div className="relative h-32 overflow-hidden">
          <img 
            src={sphere.coverImage} 
            alt={sphere.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/95"></div>
          {isSelected && (
            <Badge 
              className="absolute top-2 right-2 text-white shadow-lg"
              style={{ backgroundColor: sphere.color }}
            >
              Wybrano
            </Badge>
          )}
        </div>
      )}
      
      <div 
        className="absolute top-0 left-0 right-0 h-2 transition-all duration-500 group-hover:h-3 animate-shimmer"
        style={{ 
          backgroundColor: sphere.color,
          boxShadow: `0 4px 16px ${sphere.color}40`
        }}
      />
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
        style={{ 
          background: `radial-gradient(circle at 50% 50%, ${sphere.color}, transparent 70%)`
        }}
      />
      <CardHeader className={`${sphere.coverImage ? 'pb-4 pt-4 -mt-8' : 'pb-4 pt-6'} relative z-10`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 relative overflow-hidden border-2 border-background"
              style={{ 
                backgroundColor: `${sphere.color}20`,
                boxShadow: `0 4px 20px ${sphere.color}30`
              }}
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${sphere.color}40, transparent)`
                }}
              />
              <Icon size={36} weight="duotone" style={{ color: sphere.color }} className="relative z-10" />
            </div>
            <CardTitle className="text-xl sm:text-2xl font-bold group-hover:text-gradient transition-all">
              {sphere.name}
            </CardTitle>
          </div>
          {isSelected && (
            <Badge 
              className="text-white shadow-lg font-semibold px-4 py-1.5 animate-scale-in"
              style={{ 
                backgroundColor: sphere.color,
                boxShadow: `0 4px 12px ${sphere.color}50`
              }}
            >
              ✓ Wybrana
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pb-6 relative z-10">
        <CardDescription className="text-sm sm:text-base leading-relaxed text-balance">
          {sphere.description}
        </CardDescription>
      </CardContent>
      {isSelected && (
        <div 
          className="absolute bottom-0 left-0 right-0 h-1 animate-shimmer"
          style={{ 
            backgroundColor: sphere.color,
            boxShadow: `0 -2px 8px ${sphere.color}30`
          }}
        />
      )}
    </Card>
  )
}
