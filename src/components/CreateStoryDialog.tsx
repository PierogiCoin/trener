import { useState, useRef } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Image as ImageIcon, 
  VideoCamera, 
  TextT,
  Globe,
  Users,
  Lock,
  Sparkle,
  X
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface CreateStoryDialogProps {
  isOpen: boolean
  onClose: () => void
  onCreateStory: (data: {
    type: 'image' | 'video' | 'text'
    mediaUrl?: string
    text?: string
    backgroundColor?: string
    visibility: 'public' | 'spheres' | 'friends' | 'custom'
    visibleToSpheres?: string[]
    visibleToUserIds?: string[]
  }) => void
  userSpheres: string[]
  sphereNames: { [key: string]: string }
  friends: Array<{ userId: string; name: string; avatar?: string }>
}

const BACKGROUND_COLORS = [
  { name: 'Fiolet', color: '#6366f1' },
  { name: 'Róż', color: '#ec4899' },
  { name: 'Pomarańcz', color: '#f97316' },
  { name: 'Żółty', color: '#eab308' },
  { name: 'Zielony', color: '#22c55e' },
  { name: 'Niebieski', color: '#3b82f6' },
  { name: 'Czerwony', color: '#ef4444' },
  { name: 'Grafitowy', color: '#475569' },
]

export function CreateStoryDialog({
  isOpen,
  onClose,
  onCreateStory,
  userSpheres,
  sphereNames,
  friends
}: CreateStoryDialogProps) {
  const [storyType, setStoryType] = useState<'image' | 'video' | 'text'>('image')
  const [mediaUrl, setMediaUrl] = useState<string>()
  const [text, setText] = useState('')
  const [backgroundColor, setBackgroundColor] = useState(BACKGROUND_COLORS[0].color)
  const [visibility, setVisibility] = useState<'public' | 'spheres' | 'friends' | 'custom'>('public')
  const [selectedSpheres, setSelectedSpheres] = useState<string[]>([])
  const [selectedFriends, setSelectedFriends] = useState<string[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const imageInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Wybierz plik graficzny')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('Zdjęcie jest za duże (max 10MB)')
      return
    }

    setIsProcessing(true)

    try {
      const reader = new FileReader()
      reader.onload = (event) => {
        setMediaUrl(event.target?.result as string)
        setStoryType('image')
        setIsProcessing(false)
      }
      reader.readAsDataURL(file)
    } catch (error) {
      console.error('Błąd uploadu zdjęcia:', error)
      toast.error('Nie udało się załadować zdjęcia')
      setIsProcessing(false)
    }

    if (imageInputRef.current) {
      imageInputRef.current.value = ''
    }
  }

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('video/')) {
      toast.error('Wybierz plik wideo')
      return
    }

    if (file.size > 50 * 1024 * 1024) {
      toast.error('Wideo jest za duże (max 50MB)')
      return
    }

    setIsProcessing(true)

    try {
      const reader = new FileReader()
      reader.onload = (event) => {
        setMediaUrl(event.target?.result as string)
        setStoryType('video')
        setIsProcessing(false)
      }
      reader.readAsDataURL(file)
    } catch (error) {
      console.error('Błąd uploadu wideo:', error)
      toast.error('Nie udało się załadować wideo')
      setIsProcessing(false)
    }

    if (videoInputRef.current) {
      videoInputRef.current.value = ''
    }
  }

  const toggleSphere = (sphereId: string) => {
    setSelectedSpheres(prev =>
      prev.includes(sphereId)
        ? prev.filter(id => id !== sphereId)
        : [...prev, sphereId]
    )
  }

  const toggleFriend = (userId: string) => {
    setSelectedFriends(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  const handleCreateStory = () => {
    if (storyType === 'text') {
      if (!text.trim()) {
        toast.error('Wpisz tekst swojej relacji')
        return
      }
      if (text.trim().length > 200) {
        toast.error('Tekst może mieć maksymalnie 200 znaków')
        return
      }
    } else {
      if (!mediaUrl) {
        toast.error('Dodaj zdjęcie lub wideo')
        return
      }
    }

    if (visibility === 'spheres' && selectedSpheres.length === 0) {
      toast.error('Wybierz przynajmniej jedną sferę')
      return
    }

    if (visibility === 'custom' && selectedFriends.length === 0) {
      toast.error('Wybierz przynajmniej jednego znajomego')
      return
    }

    onCreateStory({
      type: storyType,
      mediaUrl: storyType !== 'text' ? mediaUrl : undefined,
      text: storyType === 'text' ? text.trim() : undefined,
      backgroundColor: storyType === 'text' ? backgroundColor : undefined,
      visibility,
      visibleToSpheres: visibility === 'spheres' ? selectedSpheres : undefined,
      visibleToUserIds: visibility === 'custom' ? selectedFriends : undefined
    })

    setMediaUrl(undefined)
    setText('')
    setBackgroundColor(BACKGROUND_COLORS[0].color)
    setVisibility('public')
    setSelectedSpheres([])
    setSelectedFriends([])
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Dodaj relację</DialogTitle>
          <DialogDescription>
            Twoja relacja zniknie po 24 godzinach
          </DialogDescription>
        </DialogHeader>

        <Tabs value={storyType} onValueChange={(v) => setStoryType(v as any)} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="image" className="flex items-center gap-2">
              <ImageIcon size={18} weight="duotone" />
              <span className="hidden sm:inline">Zdjęcie</span>
            </TabsTrigger>
            <TabsTrigger value="video" className="flex items-center gap-2">
              <VideoCamera size={18} weight="duotone" />
              <span className="hidden sm:inline">Wideo</span>
            </TabsTrigger>
            <TabsTrigger value="text" className="flex items-center gap-2">
              <TextT size={18} weight="duotone" />
              <span className="hidden sm:inline">Tekst</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="image" className="space-y-4 mt-4">
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />

            {mediaUrl && storyType === 'image' ? (
              <div className="relative aspect-[9/16] max-h-96 bg-black rounded-lg overflow-hidden">
                <img src={mediaUrl} alt="Preview" className="w-full h-full object-contain" />
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute top-2 right-2"
                  onClick={() => setMediaUrl(undefined)}
                >
                  <X size={16} className="mr-1" />
                  Usuń
                </Button>
              </div>
            ) : (
              <button
                onClick={() => imageInputRef.current?.click()}
                disabled={isProcessing}
                className="w-full aspect-[9/16] max-h-96 border-2 border-dashed border-border rounded-lg hover:border-primary transition-colors flex flex-col items-center justify-center gap-3 bg-muted/20 hover:bg-muted/40"
              >
                <ImageIcon size={48} weight="duotone" className="text-muted-foreground" />
                <div className="text-center">
                  <p className="font-medium">Wybierz zdjęcie</p>
                  <p className="text-sm text-muted-foreground mt-1">Max 10MB</p>
                </div>
              </button>
            )}
          </TabsContent>

          <TabsContent value="video" className="space-y-4 mt-4">
            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              onChange={handleVideoUpload}
              className="hidden"
            />

            {mediaUrl && storyType === 'video' ? (
              <div className="relative aspect-[9/16] max-h-96 bg-black rounded-lg overflow-hidden">
                <video src={mediaUrl} controls className="w-full h-full object-contain" />
                <Button
                  size="sm"
                  variant="destructive"
                  className="absolute top-2 right-2"
                  onClick={() => setMediaUrl(undefined)}
                >
                  <X size={16} className="mr-1" />
                  Usuń
                </Button>
              </div>
            ) : (
              <button
                onClick={() => videoInputRef.current?.click()}
                disabled={isProcessing}
                className="w-full aspect-[9/16] max-h-96 border-2 border-dashed border-border rounded-lg hover:border-primary transition-colors flex flex-col items-center justify-center gap-3 bg-muted/20 hover:bg-muted/40"
              >
                <VideoCamera size={48} weight="duotone" className="text-muted-foreground" />
                <div className="text-center">
                  <p className="font-medium">Wybierz wideo</p>
                  <p className="text-sm text-muted-foreground mt-1">Max 50MB, 60 sekund</p>
                </div>
              </button>
            )}
          </TabsContent>

          <TabsContent value="text" className="space-y-4 mt-4">
            <div className="space-y-3">
              <div>
                <Label htmlFor="story-text">Twój tekst</Label>
                <Textarea
                  id="story-text"
                  placeholder="Napisz coś..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  maxLength={200}
                  rows={4}
                  className="resize-none mt-2"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {text.length}/200 znaków
                </p>
              </div>

              <div>
                <Label>Kolor tła</Label>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  {BACKGROUND_COLORS.map((color) => (
                    <button
                      key={color.color}
                      onClick={() => setBackgroundColor(color.color)}
                      className={cn(
                        'h-12 rounded-lg border-2 transition-all',
                        backgroundColor === color.color
                          ? 'border-primary scale-105'
                          : 'border-transparent hover:border-border'
                      )}
                      style={{ backgroundColor: color.color }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {text && (
                <div className="aspect-[9/16] max-h-96 rounded-lg overflow-hidden flex items-center justify-center p-8" style={{ backgroundColor }}>
                  <p className="text-white text-2xl font-bold text-center break-words">
                    {text}
                  </p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        <div className="space-y-4 mt-4">
          <div>
            <Label>Kto może zobaczyć tę relację?</Label>
            <Select value={visibility} onValueChange={(v: any) => setVisibility(v)}>
              <SelectTrigger className="mt-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">
                  <div className="flex items-center gap-2">
                    <Globe size={16} />
                    Wszyscy
                  </div>
                </SelectItem>
                <SelectItem value="spheres">
                  <div className="flex items-center gap-2">
                    <Sparkle size={16} />
                    Moje sfery
                  </div>
                </SelectItem>
                <SelectItem value="friends">
                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    Znajomi
                  </div>
                </SelectItem>
                <SelectItem value="custom">
                  <div className="flex items-center gap-2">
                    <Lock size={16} />
                    Wybrani znajomi
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {visibility === 'spheres' && (
            <div className="space-y-2">
              <Label>Wybierz sfery ({selectedSpheres.length})</Label>
              <div className="grid grid-cols-2 gap-2 p-3 border rounded-lg max-h-40 overflow-y-auto">
                {userSpheres.map((sphereId) => (
                  <div key={sphereId} className="flex items-center gap-2">
                    <Checkbox
                      id={`sphere-${sphereId}`}
                      checked={selectedSpheres.includes(sphereId)}
                      onCheckedChange={() => toggleSphere(sphereId)}
                    />
                    <Label htmlFor={`sphere-${sphereId}`} className="text-sm cursor-pointer">
                      {sphereNames[sphereId] || sphereId}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {visibility === 'custom' && (
            <div className="space-y-2">
              <Label>Wybierz znajomych ({selectedFriends.length})</Label>
              <ScrollArea className="h-48 border rounded-lg p-2">
                <div className="space-y-1">
                  {friends.map((friend) => (
                    <div
                      key={friend.userId}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer"
                      onClick={() => toggleFriend(friend.userId)}
                    >
                      <Checkbox
                        checked={selectedFriends.includes(friend.userId)}
                        onCheckedChange={() => toggleFriend(friend.userId)}
                      />
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        {friend.avatar ? (
                          <img src={friend.avatar} alt={friend.name} className="w-full h-full rounded-full object-cover" />
                        ) : (
                          <span className="text-xs font-semibold text-primary">
                            {friend.name.substring(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>
                      <span className="text-sm flex-1">{friend.name}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </div>

        <div className="flex gap-2 pt-4">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Anuluj
          </Button>
          <Button
            onClick={handleCreateStory}
            disabled={isProcessing || (storyType === 'text' ? !text.trim() : !mediaUrl)}
            className="flex-1"
          >
            <Sparkle size={18} className="mr-2" weight="fill" />
            Opublikuj relację
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
