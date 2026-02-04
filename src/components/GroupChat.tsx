import { useState, useRef, useEffect } from 'react'
import { GroupChat as GroupChatType, GroupChatMessage, GroupChatMember } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { 
  PaperPlaneRight, 
  DotsThreeVertical, 
  Users, 
  Image as ImageIcon,
  File as FileIcon,
  X,
  Crown,
  SignOut,
  UserPlus,
  Trash,
  PushPin,
  PushPinSlash,
  Bell,
  BellSlash
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface GroupChatProps {
  chat: GroupChatType
  currentUserId: string
  currentUserName: string
  onSendMessage: (groupId: string, text?: string, imageUrl?: string, fileUrl?: string, fileName?: string) => void
  onLeaveGroup: (groupId: string) => void
  onRemoveMember: (groupId: string, userId: string) => void
  onAddMembers: (groupId: string, userIds: string[]) => void
  onTogglePin: (groupId: string) => void
  onToggleMute: (groupId: string) => void
  onDeleteGroup?: (groupId: string) => void
  className?: string
}

export function GroupChat({
  chat,
  currentUserId,
  currentUserName,
  onSendMessage,
  onLeaveGroup,
  onRemoveMember,
  onAddMembers,
  onTogglePin,
  onToggleMute,
  onDeleteGroup,
  className
}: GroupChatProps) {
  const [message, setMessage] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [showMembers, setShowMembers] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)

  const currentMember = chat.members.find(m => m.userId === currentUserId)
  const isAdmin = currentMember?.role === 'admin'

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [chat.messages])

  const handleSendMessage = () => {
    if (!message.trim()) return
    
    onSendMessage(chat.id, message.trim())
    setMessage('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      toast.error('Wybierz plik graficzny')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Zdjęcie jest za duże (max 5MB)')
      return
    }

    setIsUploading(true)
    
    try {
      const reader = new FileReader()
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string
        onSendMessage(chat.id, undefined, imageUrl)
        setIsUploading(false)
        toast.success('Zdjęcie wysłane!')
      }
      reader.readAsDataURL(file)
    } catch (error) {
      console.error('Błąd uploadu zdjęcia:', error)
      toast.error('Nie udało się wysłać zdjęcia')
      setIsUploading(false)
    }

    if (imageInputRef.current) {
      imageInputRef.current.value = ''
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 10 * 1024 * 1024) {
      toast.error('Plik jest za duży (max 10MB)')
      return
    }

    setIsUploading(true)
    
    try {
      const reader = new FileReader()
      reader.onload = (event) => {
        const fileUrl = event.target?.result as string
        onSendMessage(chat.id, undefined, undefined, fileUrl, file.name)
        setIsUploading(false)
        toast.success('Plik wysłany!')
      }
      reader.readAsDataURL(file)
    } catch (error) {
      console.error('Błąd uploadu pliku:', error)
      toast.error('Nie udało się wysłać pliku')
      setIsUploading(false)
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleLeaveGroup = () => {
    if (confirm(`Czy na pewno chcesz opuścić grupę "${chat.name}"?`)) {
      onLeaveGroup(chat.id)
      toast.success('Opuszczono grupę')
    }
  }

  const handleDeleteGroup = () => {
    if (confirm(`Czy na pewno chcesz usunąć grupę "${chat.name}"? Ta akcja jest nieodwracalna.`)) {
      onDeleteGroup?.(chat.id)
      toast.success('Grupa usunięta')
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    
    if (diffMins < 1) return 'Teraz'
    if (diffMins < 60) return `${diffMins}m temu`
    
    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) return `${diffHours}h temu`
    
    return date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' })
  }

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return ''
    if (bytes < 1024) return `${bytes}B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`
  }

  return (
    <Card className={cn('flex flex-col h-full', className)}>
      <CardHeader className="pb-3 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
                {chat.avatar ? (
                  <img src={chat.avatar} alt={chat.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  chat.name.substring(0, 2).toUpperCase()
                )}
              </div>
              {chat.isPinned && (
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent flex items-center justify-center">
                  <PushPin size={12} weight="fill" className="text-accent-foreground" />
                </div>
              )}
            </div>
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                {chat.name}
                {chat.type === 'event' && <Badge variant="secondary">Wydarzenie</Badge>}
                {chat.type === 'sphere' && <Badge variant="secondary">Sfera</Badge>}
              </CardTitle>
              <CardDescription className="text-sm">
                {chat.members.length} {chat.members.length === 1 ? 'członek' : 'członków'}
                {' • '}
                {chat.members.filter(m => m.isOnline).length} online
              </CardDescription>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMembers(!showMembers)}
            >
              <Users size={20} weight="duotone" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <DotsThreeVertical size={20} weight="bold" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Opcje grupy</DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                <DropdownMenuItem onClick={() => onTogglePin(chat.id)}>
                  {chat.isPinned ? (
                    <>
                      <PushPinSlash size={16} className="mr-2" />
                      Odepnij grupę
                    </>
                  ) : (
                    <>
                      <PushPin size={16} className="mr-2" />
                      Przypnij grupę
                    </>
                  )}
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => onToggleMute(chat.id)}>
                  {chat.settings?.muteNotifications ? (
                    <>
                      <Bell size={16} className="mr-2" />
                      Włącz powiadomienia
                    </>
                  ) : (
                    <>
                      <BellSlash size={16} className="mr-2" />
                      Wycisz powiadomienia
                    </>
                  )}
                </DropdownMenuItem>

                {isAdmin && chat.settings?.allowMemberInvites && (
                  <DropdownMenuItem>
                    <UserPlus size={16} className="mr-2" />
                    Dodaj członków
                  </DropdownMenuItem>
                )}

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={handleLeaveGroup} className="text-destructive">
                  <SignOut size={16} className="mr-2" />
                  Opuść grupę
                </DropdownMenuItem>

                {isAdmin && onDeleteGroup && (
                  <DropdownMenuItem onClick={handleDeleteGroup} className="text-destructive">
                    <Trash size={16} className="mr-2" />
                    Usuń grupę
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>

      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 flex flex-col">
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {chat.messages.map((msg) => {
                const isOwn = msg.senderId === currentUserId
                const isSystem = msg.isSystemMessage

                if (isSystem) {
                  return (
                    <div key={msg.id} className="flex justify-center">
                      <div className="px-3 py-1 bg-muted rounded-full text-xs text-muted-foreground">
                        {msg.text}
                      </div>
                    </div>
                  )
                }

                return (
                  <div key={msg.id} className={cn('flex gap-2', isOwn && 'flex-row-reverse')}>
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      {msg.senderAvatar ? (
                        <img src={msg.senderAvatar} alt={msg.senderName} className="w-full h-full rounded-full object-cover" />
                      ) : (
                        <span className="text-xs font-semibold text-primary">
                          {msg.senderName.substring(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>

                    <div className={cn('flex flex-col gap-1 max-w-[70%]', isOwn && 'items-end')}>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-muted-foreground">
                          {msg.senderName}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatTime(msg.timestamp)}
                        </span>
                      </div>

                      {msg.text && (
                        <div className={cn(
                          'px-4 py-2 rounded-2xl',
                          isOwn 
                            ? 'bg-primary text-primary-foreground' 
                            : 'bg-muted'
                        )}>
                          <p className="text-sm whitespace-pre-wrap break-words">{msg.text}</p>
                        </div>
                      )}

                      {msg.imageUrl && (
                        <div className="rounded-lg overflow-hidden border border-border">
                          <img 
                            src={msg.imageUrl} 
                            alt="Załącznik" 
                            className="max-w-full h-auto max-h-64 object-contain"
                          />
                        </div>
                      )}

                      {msg.fileUrl && (
                        <div className={cn(
                          'px-4 py-3 rounded-lg border flex items-center gap-3',
                          isOwn ? 'border-primary bg-primary/5' : 'border-border bg-muted'
                        )}>
                          <FileIcon size={24} weight="duotone" className="text-muted-foreground" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{msg.fileName}</p>
                            <p className="text-xs text-muted-foreground">{formatFileSize(msg.fileSize)}</p>
                          </div>
                          <Button size="sm" variant="ghost">Pobierz</Button>
                        </div>
                      )}

                      {msg.readBy && msg.readBy.length > 0 && isOwn && (
                        <div className="text-xs text-muted-foreground">
                          Odczytane przez {msg.readBy.length}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </ScrollArea>

          <div className="border-t p-4">
            <div className="flex gap-2">
              {chat.settings?.allowImageSharing && (
                <>
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => imageInputRef.current?.click()}
                    disabled={isUploading}
                  >
                    <ImageIcon size={20} weight="duotone" />
                  </Button>
                </>
              )}

              {chat.settings?.allowFileSharing && (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                  >
                    <FileIcon size={20} weight="duotone" />
                  </Button>
                </>
              )}

              <Input
                placeholder="Napisz wiadomość..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyPress}
                disabled={isUploading}
                className="flex-1"
              />

              <Button
                onClick={handleSendMessage}
                disabled={!message.trim() || isUploading}
                size="sm"
              >
                <PaperPlaneRight size={20} weight="fill" />
              </Button>
            </div>
          </div>
        </div>

        {showMembers && (
          <>
            <Separator orientation="vertical" />
            <div className="w-64 border-l">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold text-sm">Członkowie ({chat.members.length})</h3>
                  
                  {chat.members.map((member) => (
                    <div key={member.userId} className="flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            {member.avatar ? (
                              <img src={member.avatar} alt={member.name} className="w-full h-full rounded-full object-cover" />
                            ) : (
                              <span className="text-xs font-semibold text-primary">
                                {member.name.substring(0, 2).toUpperCase()}
                              </span>
                            )}
                          </div>
                          {member.isOnline && (
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-background" />
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate flex items-center gap-1">
                            {member.name}
                            {member.role === 'admin' && (
                              <Crown size={14} weight="fill" className="text-amber-500" />
                            )}
                          </p>
                          {member.lastSeen && !member.isOnline && (
                            <p className="text-xs text-muted-foreground">
                              {formatTime(member.lastSeen)}
                            </p>
                          )}
                        </div>
                      </div>

                      {isAdmin && member.userId !== currentUserId && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <DotsThreeVertical size={16} />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => onRemoveMember(chat.id, member.userId)}
                              className="text-destructive"
                            >
                              <X size={16} className="mr-2" />
                              Usuń z grupy
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          </>
        )}
      </div>
    </Card>
  )
}
