import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Friend } from '@/types'
import { Users, Image as ImageIcon, X } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface CreateGroupDialogProps {
  isOpen: boolean
  onClose: () => void
  onCreateGroup: (data: {
    name: string
    description?: string
    avatar?: string
    memberIds: string[]
    settings: {
      allowMemberInvites: boolean
      allowFileSharing: boolean
      allowImageSharing: boolean
    }
  }) => void
  friends: Friend[]
  currentUserId: string
}

export function CreateGroupDialog({
  isOpen,
  onClose,
  onCreateGroup,
  friends,
  currentUserId
}: CreateGroupDialogProps) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [avatar, setAvatar] = useState<string>()
  const [selectedMembers, setSelectedMembers] = useState<string[]>([])
  const [allowMemberInvites, setAllowMemberInvites] = useState(true)
  const [allowFileSharing, setAllowFileSharing] = useState(true)
  const [allowImageSharing, setAllowImageSharing] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Wybierz plik graficzny')
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error('Zdjęcie jest za duże (max 2MB)')
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      setAvatar(event.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const toggleMember = (userId: string) => {
    setSelectedMembers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  const handleCreateGroup = () => {
    if (!name.trim()) {
      toast.error('Nazwa grupy jest wymagana')
      return
    }

    if (name.trim().length < 3) {
      toast.error('Nazwa grupy musi mieć minimum 3 znaki')
      return
    }

    if (selectedMembers.length === 0) {
      toast.error('Dodaj przynajmniej jednego członka')
      return
    }

    onCreateGroup({
      name: name.trim(),
      description: description.trim() || undefined,
      avatar,
      memberIds: selectedMembers,
      settings: {
        allowMemberInvites,
        allowFileSharing,
        allowImageSharing
      }
    })

    setName('')
    setDescription('')
    setAvatar(undefined)
    setSelectedMembers([])
    setAllowMemberInvites(true)
    setAllowFileSharing(true)
    setAllowImageSharing(true)
    setSearchQuery('')
  }

  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Utwórz grupę</DialogTitle>
          <DialogDescription>
            Stwórz grupowy czat dla znajomych, wydarzeń lub swojej sfery
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="relative group">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-2xl overflow-hidden">
                  {avatar ? (
                    <img src={avatar} alt="Avatar grupy" className="w-full h-full object-cover" />
                  ) : (
                    <Users size={32} weight="duotone" />
                  )}
                </div>
                <label className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-full cursor-pointer">
                  <ImageIcon size={24} className="text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarUpload}
                    className="hidden"
                  />
                </label>
                {avatar && (
                  <Button
                    size="sm"
                    variant="destructive"
                    className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                    onClick={() => setAvatar(undefined)}
                  >
                    <X size={16} />
                  </Button>
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">Max 2MB</p>
            </div>

            <div className="flex-1 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="group-name">Nazwa grupy *</Label>
                <Input
                  id="group-name"
                  placeholder="Np. Rowerzyści Kraków"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={50}
                />
                <p className="text-xs text-muted-foreground">
                  {name.length}/50 znaków
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="group-description">Opis (opcjonalnie)</Label>
                <Textarea
                  id="group-description"
                  placeholder="O czym jest ta grupa?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  maxLength={200}
                  rows={3}
                />
                <p className="text-xs text-muted-foreground">
                  {description.length}/200 znaków
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Label>Ustawienia grupy</Label>
            
            <div className="space-y-3 p-4 border rounded-lg">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="allow-invites" className="text-sm font-medium">
                    Członkowie mogą zapraszać innych
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Pozwól wszystkim członkom dodawać nowych użytkowników
                  </p>
                </div>
                <Switch
                  id="allow-invites"
                  checked={allowMemberInvites}
                  onCheckedChange={setAllowMemberInvites}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="allow-images" className="text-sm font-medium">
                    Udostępnianie zdjęć
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Pozwól członkom wysyłać zdjęcia
                  </p>
                </div>
                <Switch
                  id="allow-images"
                  checked={allowImageSharing}
                  onCheckedChange={setAllowImageSharing}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="allow-files" className="text-sm font-medium">
                    Udostępnianie plików
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Pozwól członkom wysyłać dokumenty i inne pliki
                  </p>
                </div>
                <Switch
                  id="allow-files"
                  checked={allowFileSharing}
                  onCheckedChange={setAllowFileSharing}
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>
                Wybierz członków *
                {selectedMembers.length > 0 && (
                  <span className="ml-2 text-sm font-normal text-muted-foreground">
                    ({selectedMembers.length} wybrano)
                  </span>
                )}
              </Label>
              {selectedMembers.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedMembers([])}
                >
                  Wyczyść
                </Button>
              )}
            </div>

            <Input
              placeholder="Szukaj znajomych..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            {selectedMembers.length > 0 && (
              <div className="flex flex-wrap gap-2 p-3 bg-muted rounded-lg">
                {selectedMembers.map(userId => {
                  const friend = friends.find(f => f.userId === userId)
                  if (!friend) return null
                  
                  return (
                    <Badge
                      key={userId}
                      variant="secondary"
                      className="pl-2 pr-1 py-1 gap-1"
                    >
                      {friend.name}
                      <button
                        onClick={() => toggleMember(userId)}
                        className="ml-1 hover:bg-background/20 rounded-full p-0.5"
                      >
                        <X size={12} />
                      </button>
                    </Badge>
                  )
                })}
              </div>
            )}

            <ScrollArea className="h-64 border rounded-lg">
              <div className="p-2 space-y-1">
                {filteredFriends.length === 0 ? (
                  <div className="py-8 text-center text-muted-foreground text-sm">
                    {searchQuery ? 'Nie znaleziono znajomych' : 'Brak znajomych do dodania'}
                  </div>
                ) : (
                  filteredFriends.map((friend) => (
                    <div
                      key={friend.userId}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => toggleMember(friend.userId)}
                    >
                      <Checkbox
                        checked={selectedMembers.includes(friend.userId)}
                        onCheckedChange={() => toggleMember(friend.userId)}
                      />
                      
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        {friend.avatar ? (
                          <img src={friend.avatar} alt={friend.name} className="w-full h-full rounded-full object-cover" />
                        ) : (
                          <span className="text-sm font-semibold text-primary">
                            {friend.name.substring(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{friend.name}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {friend.location}
                        </p>
                      </div>

                      {friend.mutualSpheres && friend.mutualSpheres.length > 0 && (
                        <Badge variant="secondary" className="text-xs">
                          {friend.mutualSpheres.length} wspólne sfery
                        </Badge>
                      )}
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Anuluj
          </Button>
          <Button
            onClick={handleCreateGroup}
            disabled={!name.trim() || selectedMembers.length === 0}
          >
            <Users size={18} className="mr-2" />
            Utwórz grupę
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
