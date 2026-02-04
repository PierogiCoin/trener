import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Camera, Trash, Plus, Image as ImageIcon, X } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { PhotoUploadHelper } from '@/components/PhotoUploadHelper'

interface PhotoGalleryManagerProps {
  avatar?: string
  coverPhoto?: string
  photoGallery?: string[]
  onUpdateAvatar: (url: string) => void
  onUpdateCoverPhoto: (url: string) => void
  onUpdateGallery: (photos: string[]) => void
}

export function PhotoGalleryManager({
  avatar,
  coverPhoto,
  photoGallery = [],
  onUpdateAvatar,
  onUpdateCoverPhoto,
  onUpdateGallery
}: PhotoGalleryManagerProps) {
  const [showAvatarDialog, setShowAvatarDialog] = useState(false)
  const [showCoverDialog, setShowCoverDialog] = useState(false)
  const [showGalleryDialog, setShowGalleryDialog] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState('')
  const [coverUrl, setCoverUrl] = useState('')
  const [galleryUrl, setGalleryUrl] = useState('')
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)

  const handleAddAvatar = () => {
    if (!avatarUrl.trim()) {
      toast.error('Podaj URL zdjęcia')
      return
    }

    onUpdateAvatar(avatarUrl)
    setAvatarUrl('')
    setShowAvatarDialog(false)
    toast.success('Zdjęcie profilowe zaktualizowane!')
  }

  const handleAddCoverPhoto = () => {
    if (!coverUrl.trim()) {
      toast.error('Podaj URL zdjęcia')
      return
    }

    onUpdateCoverPhoto(coverUrl)
    setCoverUrl('')
    setShowCoverDialog(false)
    toast.success('Zdjęcie tła zaktualizowane!')
  }

  const handleAddToGallery = () => {
    if (!galleryUrl.trim()) {
      toast.error('Podaj URL zdjęcia')
      return
    }

    if (photoGallery.length >= 12) {
      toast.error('Możesz mieć maksymalnie 12 zdjęć w galerii')
      return
    }

    const newGallery = [...photoGallery, galleryUrl]
    onUpdateGallery(newGallery)
    setGalleryUrl('')
    setShowGalleryDialog(false)
    toast.success('Zdjęcie dodane do galerii!')
  }

  const handleRemoveFromGallery = (photoUrl: string) => {
    const newGallery = photoGallery.filter(p => p !== photoUrl)
    onUpdateGallery(newGallery)
    toast.success('Zdjęcie usunięte z galerii')
  }

  const samplePhotos = [
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=400&h=400&fit=crop'
  ]

  const sampleAvatars = [
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face'
  ]

  const sampleCovers = [
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&h=300&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=300&fit=crop',
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=300&fit=crop',
    'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=1200&h=300&fit=crop'
  ]

  return (
    <div className="space-y-6">
      <PhotoUploadHelper />
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera size={24} weight="duotone" className="text-primary" />
            Zdjęcie profilowe
          </CardTitle>
          <CardDescription>
            Twoje główne zdjęcie widoczne w całej aplikacji
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {avatar ? (
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={avatar}
                  alt="Avatar"
                  className="w-32 h-32 rounded-full object-cover border-4 border-primary/20 shadow-lg"
                />
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-8 w-8 rounded-full p-0"
                  onClick={() => onUpdateAvatar('')}
                >
                  <X size={16} />
                </Button>
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">
                  Kliknij "Zmień zdjęcie", aby zaktualizować swój avatar
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-32 border-2 border-dashed border-muted-foreground/25 rounded-lg">
              <div className="text-center">
                <Camera size={48} className="mx-auto text-muted-foreground/50 mb-2" />
                <p className="text-sm text-muted-foreground">Brak zdjęcia profilowego</p>
              </div>
            </div>
          )}
          <Button onClick={() => setShowAvatarDialog(true)} className="w-full">
            <Camera size={18} className="mr-2" />
            {avatar ? 'Zmień zdjęcie' : 'Dodaj zdjęcie'}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ImageIcon size={24} weight="duotone" className="text-primary" />
            Zdjęcie tła profilu
          </CardTitle>
          <CardDescription>
            Duże zdjęcie widoczne na górze Twojego profilu
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {coverPhoto ? (
            <div className="relative">
              <img
                src={coverPhoto}
                alt="Cover"
                className="w-full h-48 object-cover rounded-lg shadow-lg"
              />
              <Button
                size="sm"
                variant="destructive"
                className="absolute top-2 right-2"
                onClick={() => onUpdateCoverPhoto('')}
              >
                <Trash size={16} className="mr-2" />
                Usuń
              </Button>
            </div>
          ) : (
            <div className="flex items-center justify-center h-48 border-2 border-dashed border-muted-foreground/25 rounded-lg">
              <div className="text-center">
                <ImageIcon size={48} className="mx-auto text-muted-foreground/50 mb-2" />
                <p className="text-sm text-muted-foreground">Brak zdjęcia tła</p>
              </div>
            </div>
          )}
          <Button onClick={() => setShowCoverDialog(true)} className="w-full">
            <ImageIcon size={18} className="mr-2" />
            {coverPhoto ? 'Zmień zdjęcie tła' : 'Dodaj zdjęcie tła'}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon size={24} weight="duotone" className="text-primary" />
                Galeria zdjęć
              </CardTitle>
              <CardDescription>
                Pokaż swoje pasje i osiągnięcia (maksymalnie 12 zdjęć)
              </CardDescription>
            </div>
            <Badge variant="secondary">
              {photoGallery.length}/12
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {photoGallery.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {photoGallery.map((photo, index) => (
                <div key={index} className="relative group">
                  <img
                    src={photo}
                    alt={`Galeria ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-75 transition-opacity"
                    onClick={() => setSelectedPhoto(photo)}
                  />
                  <Button
                    size="sm"
                    variant="destructive"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0"
                    onClick={() => handleRemoveFromGallery(photo)}
                  >
                    <Trash size={14} />
                  </Button>
                </div>
              ))}
              {photoGallery.length < 12 && (
                <button
                  onClick={() => setShowGalleryDialog(true)}
                  className="h-32 border-2 border-dashed border-muted-foreground/25 rounded-lg hover:border-primary/50 hover:bg-primary/5 transition-all flex items-center justify-center"
                >
                  <div className="text-center">
                    <Plus size={32} className="mx-auto text-muted-foreground/50 mb-1" />
                    <p className="text-xs text-muted-foreground">Dodaj zdjęcie</p>
                  </div>
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-48 border-2 border-dashed border-muted-foreground/25 rounded-lg">
              <div className="text-center">
                <ImageIcon size={48} className="mx-auto text-muted-foreground/50 mb-2" />
                <p className="text-sm text-muted-foreground mb-4">Brak zdjęć w galerii</p>
                <Button onClick={() => setShowGalleryDialog(true)}>
                  <Plus size={18} className="mr-2" />
                  Dodaj pierwsze zdjęcie
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={showAvatarDialog} onOpenChange={setShowAvatarDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Dodaj zdjęcie profilowe</DialogTitle>
            <DialogDescription>
              Wklej URL swojego zdjęcia lub wybierz z przykładowych
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="avatar-url">URL zdjęcia</Label>
              <Input
                id="avatar-url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://example.com/photo.jpg"
              />
            </div>
            
            <div className="space-y-2">
              <Label>Lub wybierz przykładowe zdjęcie:</Label>
              <div className="grid grid-cols-4 gap-4">
                {sampleAvatars.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => setAvatarUrl(url)}
                    className={`relative rounded-lg overflow-hidden border-2 hover:border-primary transition-all ${
                      avatarUrl === url ? 'border-primary ring-2 ring-primary' : 'border-transparent'
                    }`}
                  >
                    <img src={url} alt={`Sample ${index + 1}`} className="w-full aspect-square object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {avatarUrl && (
              <div className="space-y-2">
                <Label>Podgląd:</Label>
                <div className="flex justify-center">
                  <img
                    src={avatarUrl}
                    alt="Preview"
                    className="w-32 h-32 rounded-full object-cover border-4 border-primary/20"
                  />
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setShowAvatarDialog(false)}>
              Anuluj
            </Button>
            <Button onClick={handleAddAvatar}>
              <Camera size={18} className="mr-2" />
              Zapisz zdjęcie
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showCoverDialog} onOpenChange={setShowCoverDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Dodaj zdjęcie tła</DialogTitle>
            <DialogDescription>
              Wklej URL zdjęcia lub wybierz z przykładowych
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="cover-url">URL zdjęcia</Label>
              <Input
                id="cover-url"
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                placeholder="https://example.com/photo.jpg"
              />
            </div>
            
            <div className="space-y-2">
              <Label>Lub wybierz przykładowe zdjęcie:</Label>
              <div className="grid grid-cols-2 gap-4">
                {sampleCovers.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => setCoverUrl(url)}
                    className={`relative rounded-lg overflow-hidden border-2 hover:border-primary transition-all ${
                      coverUrl === url ? 'border-primary ring-2 ring-primary' : 'border-transparent'
                    }`}
                  >
                    <img src={url} alt={`Sample ${index + 1}`} className="w-full h-24 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {coverUrl && (
              <div className="space-y-2">
                <Label>Podgląd:</Label>
                <img
                  src={coverUrl}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
            )}
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setShowCoverDialog(false)}>
              Anuluj
            </Button>
            <Button onClick={handleAddCoverPhoto}>
              <ImageIcon size={18} className="mr-2" />
              Zapisz zdjęcie
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showGalleryDialog} onOpenChange={setShowGalleryDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Dodaj zdjęcie do galerii</DialogTitle>
            <DialogDescription>
              Wklej URL zdjęcia lub wybierz z przykładowych
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="gallery-url">URL zdjęcia</Label>
              <Input
                id="gallery-url"
                value={galleryUrl}
                onChange={(e) => setGalleryUrl(e.target.value)}
                placeholder="https://example.com/photo.jpg"
              />
            </div>
            
            <div className="space-y-2">
              <Label>Lub wybierz przykładowe zdjęcie:</Label>
              <div className="grid grid-cols-3 gap-4">
                {samplePhotos.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => setGalleryUrl(url)}
                    className={`relative rounded-lg overflow-hidden border-2 hover:border-primary transition-all ${
                      galleryUrl === url ? 'border-primary ring-2 ring-primary' : 'border-transparent'
                    }`}
                  >
                    <img src={url} alt={`Sample ${index + 1}`} className="w-full aspect-square object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {galleryUrl && (
              <div className="space-y-2">
                <Label>Podgląd:</Label>
                <img
                  src={galleryUrl}
                  alt="Preview"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            )}
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setShowGalleryDialog(false)}>
              Anuluj
            </Button>
            <Button onClick={handleAddToGallery}>
              <Plus size={18} className="mr-2" />
              Dodaj do galerii
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader className="sr-only">
            <DialogTitle>Podgląd zdjęcia</DialogTitle>
          </DialogHeader>
          {selectedPhoto && (
            <img
              src={selectedPhoto}
              alt="Full size"
              className="w-full max-h-[80vh] object-contain rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
