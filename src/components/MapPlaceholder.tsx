import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MapPin, Storefront, Wrench, Barbell } from '@phosphor-icons/react'

interface ServiceLocation {
  id: string
  name: string
  type: 'shop' | 'service' | 'gym' | 'other'
  address: string
  distance: number
  rating: number
}

interface MapPlaceholderProps {
  sphereName: string
  locations: ServiceLocation[]
}

const ServiceIcon = ({ type }: { type: string }) => {
  const iconMap = {
    shop: Storefront,
    service: Wrench,
    gym: Barbell,
    other: MapPin
  }
  const Icon = iconMap[type as keyof typeof iconMap] || MapPin
  return <Icon size={20} weight="duotone" />
}

export function MapPlaceholder({ sphereName, locations }: MapPlaceholderProps) {
  return (
    <div className="space-y-4">
      <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 rounded-lg flex items-center justify-center border-2 border-dashed border-border">
        <div className="text-center text-muted-foreground p-8">
          <MapPin size={64} className="mx-auto mb-4 opacity-50" />
          <p className="font-medium text-lg">Mapa w budowie</p>
          <p className="text-sm mt-2 max-w-md">
            Wkrótce: interaktywna mapa z miejscami dla sfery {sphereName}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        {locations.map((location) => (
          <Card key={location.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <ServiceIcon type={location.type} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium text-sm truncate">{location.name}</p>
                    <Badge variant="secondary" className="flex-shrink-0 text-xs">
                      ⭐ {location.rating}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{location.address}</p>
                  <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                    <MapPin size={12} />
                    <span>{location.distance} km</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
