import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Sphere } from '@/types'
import { Image as ImageIcon, Users, CalendarPlus } from '@phosphor-icons/react'

interface SphereGalleryProps {
  sphere: Sphere
  userCount?: number
  eventCount?: number
}

export function SphereGallery({ sphere, userCount, eventCount }: SphereGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)

  if (!sphere.gallery || sphere.gallery.length === 0) {
    return null
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon size={24} weight="duotone" style={{ color: sphere.color }} />
                Galeria: {sphere.name}
              </CardTitle>
              <CardDescription className="mt-2">
                Zdjęcia i momenty z tej społeczności
              </CardDescription>
            </div>
            <div className="flex gap-2">
              {userCount && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Users size={14} />
                  {userCount}
                </Badge>
              )}
              {eventCount && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  <CalendarPlus size={14} />
                  {eventCount}
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {sphere.gallery.map((photo, index) => (
              <button
                key={index}
                onClick={() => setSelectedPhoto(photo)}
                className="relative aspect-square rounded-lg overflow-hidden group/photo cursor-pointer border-2 border-transparent hover:border-primary/50 transition-all"
              >
                <img
                  src={photo}
                  alt={`${sphere.name} ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover/photo:scale-110"
                  loading="lazy"
                />
                <div 
                  className="absolute inset-0 opacity-0 group-hover/photo:opacity-20 transition-opacity duration-300"
                  style={{ backgroundColor: sphere.color }}
                />
                <div className="absolute bottom-2 right-2 opacity-0 group-hover/photo:opacity-100 transition-opacity">
                  <Badge 
                    className="text-white shadow-lg"
                    style={{ backgroundColor: sphere.color }}
                  >
                    Powiększ
                  </Badge>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Zdjęcie z galerii</DialogTitle>
          </DialogHeader>
          {selectedPhoto && (
            <div className="relative">
              <img
                src={selectedPhoto}
                alt="Full size"
                className="w-full max-h-[80vh] object-contain rounded-lg"
              />
              <Badge 
                className="absolute top-4 left-4 text-white shadow-lg"
                style={{ backgroundColor: sphere.color }}
              >
                {sphere.name}
              </Badge>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
