import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Camera, Trash, Star, Upload, Image as ImageIcon, Sparkle } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

interface Photo {
  id: string
  url: string
  sphereId?: string
  caption?: string
  uploadedAt: string
  isProfilePhoto: boolean
  isFeatured: boolean
}

interface ProfilePhotoManagerProps {
  photos: Photo[]
  onUpload: (file: File, sphereId?: string, caption?: string) => void
  onDelete: (photoId: string) => void
  onSetProfilePhoto: (photoId: string) => void
  onToggleFeatured: (photoId: string) => void
  maxPhotos?: number
}

export function ProfilePhotoManager({
  photos,
  onUpload,
  onDelete,
  onSetProfilePhoto,
  onToggleFeatured,
  maxPhotos = 20
}: ProfilePhotoManagerProps) {
  const [showUploadDialog, setShowUploadDialog] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [caption, setCaption] = useState('')
  const [selectedSphere, setSelectedSphere] = useState<string>('')
  const [previewUrl, setPreviewUrl] = useState<string>('')

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Wybierz plik graficzny (JPG, PNG, GIF)')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Maksymalny rozmiar zdjęcia to 5MB')
      return
    }

    setSelectedFile(file)
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    setShowUploadDialog(true)
  }

  const handleUpload = () => {
    if (!selectedFile) return

    if (photos.length >= maxPhotos) {
      toast.error(`Możesz mieć maksymalnie ${maxPhotos} zdjęć`)
      return
    }

    onUpload(selectedFile, selectedSphere || undefined, caption || undefined)
    
    setShowUploadDialog(false)
    setSelectedFile(null)
    setCaption('')
    setSelectedSphere('')
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
    setPreviewUrl('')
  }

  const handleDeletePhoto = (photoId: string) => {
    const photo = photos.find(p => p.id === photoId)
    if (photo?.isProfilePhoto) {
      toast.error('Nie możesz usunąć zdjęcia profilowego. Najpierw ustaw inne zdjęcie jako główne.')
      return
    }
    onDelete(photoId)
  }

  const profilePhoto = photos.find(p => p.isProfilePhoto)
  const featuredPhotos = photos.filter(p => p.isFeatured && !p.isProfilePhoto)
  const otherPhotos = photos.filter(p => !p.isFeatured && !p.isProfilePhoto)

  return (
    <>
      <Card className="luxury-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon size={24} weight="duotone" className="text-primary" />
                Galeria zdjęć
              </CardTitle>
              <CardDescription>
                {photos.length}/{maxPhotos} zdjęć • Dodaj zdjęcia do swojego profilu i sfer
              </CardDescription>
            </div>
            <Button
              onClick={() => document.getElementById('photo-upload')?.click()}
              disabled={photos.length >= maxPhotos}
              className="premium-button"
            >
              <Upload size={18} className="mr-2" />
              Dodaj zdjęcie
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <input
            id="photo-upload"
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />

          {profilePhoto && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <Star size={16} weight="fill" className="text-primary" />
                Zdjęcie profilowe
              </h3>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative group sphere-card rounded-xl overflow-hidden"
              >
                <img
                  src={previewUrl || '/placeholder-avatar.jpg'}
                  alt="Zdjęcie profilowe"
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-4 flex gap-2">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDeletePhoto(profilePhoto.id)}
                      className="flex-1"
                    >
                      <Trash size={16} className="mr-2" />
                      Usuń
                    </Button>
                  </div>
                </div>
                {profilePhoto.caption && (
                  <div className="absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/50 to-transparent">
                    <p className="text-white text-sm font-medium">{profilePhoto.caption}</p>
                  </div>
                )}
              </motion.div>
            </div>
          )}

          {featuredPhotos.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <Sparkle size={16} weight="fill" className="text-accent" />
                Wyróżnione zdjęcia
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <AnimatePresence mode="popLayout">
                  {featuredPhotos.map((photo) => (
                    <motion.div
                      key={photo.id}
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="relative group card-hover rounded-lg overflow-hidden"
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption || 'Zdjęcie'}
                        className="w-full aspect-square object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute bottom-0 left-0 right-0 p-2 flex gap-1">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => onSetProfilePhoto(photo.id)}
                            className="flex-1 text-xs"
                          >
                            <Camera size={14} className="mr-1" />
                            Ustaw jako główne
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => onToggleFeatured(photo.id)}
                            className="text-xs"
                          >
                            <Star size={14} />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDeletePhoto(photo.id)}
                            className="text-xs"
                          >
                            <Trash size={14} />
                          </Button>
                        </div>
                      </div>
                      {photo.caption && (
                        <div className="absolute top-0 left-0 right-0 p-2 bg-gradient-to-b from-black/50 to-transparent">
                          <p className="text-white text-xs font-medium truncate">{photo.caption}</p>
                        </div>
                      )}
                      <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">
                        <Star size={12} weight="fill" />
                      </Badge>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}

          {otherPhotos.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold">Wszystkie zdjęcia</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <AnimatePresence mode="popLayout">
                  {otherPhotos.map((photo) => (
                    <motion.div
                      key={photo.id}
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="relative group card-hover rounded-lg overflow-hidden"
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption || 'Zdjęcie'}
                        className="w-full aspect-square object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute bottom-0 left-0 right-0 p-2 flex gap-1 flex-col">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => onSetProfilePhoto(photo.id)}
                            className="text-xs"
                          >
                            <Camera size={14} className="mr-1" />
                            Główne
                          </Button>
                          <div className="flex gap-1">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => onToggleFeatured(photo.id)}
                              className="flex-1 text-xs"
                            >
                              <Star size={14} />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeletePhoto(photo.id)}
                              className="flex-1 text-xs"
                            >
                              <Trash size={14} />
                            </Button>
                          </div>
                        </div>
                      </div>
                      {photo.caption && (
                        <div className="absolute top-0 left-0 right-0 p-2 bg-gradient-to-b from-black/50 to-transparent">
                          <p className="text-white text-xs font-medium truncate">{photo.caption}</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}

          {photos.length === 0 && (
            <div className="text-center py-12 space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-muted flex items-center justify-center">
                <ImageIcon size={40} className="text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Brak zdjęć</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Dodaj zdjęcia do swojego profilu, aby wyróżnić się w społeczności
                </p>
                <Button onClick={() => document.getElementById('photo-upload')?.click()}>
                  <Upload size={18} className="mr-2" />
                  Dodaj pierwsze zdjęcie
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Dodaj nowe zdjęcie</DialogTitle>
            <DialogDescription>
              Uzupełnij szczegóły swojego zdjęcia
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {previewUrl && (
              <div className="rounded-lg overflow-hidden border">
                <img
                  src={previewUrl}
                  alt="Podgląd"
                  className="w-full aspect-video object-cover"
                />
              </div>
            )}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Podpis (opcjonalnie)
              </label>
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Opisz swoje zdjęcie..."
                className="w-full px-3 py-2 border rounded-lg"
                maxLength={100}
              />
              <p className="text-xs text-muted-foreground">
                {caption.length}/100 znaków
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Powiąż ze sferą (opcjonalnie)
              </label>
              <select
                value={selectedSphere}
                onChange={(e) => setSelectedSphere(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="">Brak powiązania</option>
                <option value="cycling">Kolarstwo</option>
                <option value="running">Bieganie</option>
                <option value="climbing">Wspinaczka</option>
                <option value="yoga">Yoga</option>
                <option value="gym">Siłownia</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowUploadDialog(false)
                setSelectedFile(null)
                setCaption('')
                setSelectedSphere('')
                if (previewUrl) {
                  URL.revokeObjectURL(previewUrl)
                }
                setPreviewUrl('')
              }}
            >
              Anuluj
            </Button>
            <Button onClick={handleUpload} className="premium-button">
              <Upload size={18} className="mr-2" />
              Dodaj zdjęcie
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
