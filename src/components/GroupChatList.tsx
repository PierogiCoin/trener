import React, { useState } from 'react'
import { GroupChat } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Users, MagnifyingGlass, PushPin, Plus } from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface GroupChatListProps {
  chats: GroupChat[]
  selectedChatId?: string
  onSelectChat: (chatId: string) => void
  onCreateGroup: () => void
  className?: string
}

export function GroupChatList({
  chats,
  selectedChatId,
  onSelectChat,
  onCreateGroup,
  className
}: GroupChatListProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.description?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const pinnedChats = filteredChats.filter(chat => chat.isPinned)
  const unpinnedChats = filteredChats.filter(chat => !chat.isPinned)

  const formatLastActivity = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    
    if (diffMins < 1) return 'Teraz'
    if (diffMins < 60) return `${diffMins}m`
    
    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) return `${diffHours}h`
    
    const diffDays = Math.floor(diffHours / 24)
    if (diffDays < 7) return `${diffDays}d`
    
    return date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' })
  }

  const getLastMessage = (chat: GroupChat) => {
    const lastMsg = chat.messages[chat.messages.length - 1]
    if (!lastMsg) return 'Brak wiadomości'
    
    if (lastMsg.isSystemMessage) return lastMsg.text || ''
    
    const prefix = lastMsg.senderName + ': '
    
    if (lastMsg.imageUrl) return prefix + '📷 Zdjęcie'
    if (lastMsg.fileUrl) return prefix + '📎 ' + (lastMsg.fileName || 'Plik')
    
    return prefix + (lastMsg.text || '')
  }

  const ChatItem = ({ chat }: { chat: GroupChat }) => {
    const isSelected = selectedChatId === chat.id
    const hasUnread = (chat.unreadCount || 0) > 0

    return (
      <button
        onClick={() => onSelectChat(chat.id)}
        className={cn(
          'w-full p-3 rounded-lg text-left transition-colors hover:bg-muted/50',
          isSelected && 'bg-muted'
        )}
      >
        <div className="flex items-start gap-3">
          <div className="relative flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
              {chat.avatar ? (
                <img src={chat.avatar} alt={chat.name} className="w-full h-full rounded-full object-cover" />
              ) : (
                chat.name.substring(0, 2).toUpperCase()
              )}
            </div>
            {chat.isPinned && (
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent flex items-center justify-center">
                <PushPin size={10} weight="fill" className="text-accent-foreground" />
              </div>
            )}
            {hasUnread && (
              <div className="absolute -bottom-1 -right-1 min-w-5 h-5 rounded-full bg-destructive flex items-center justify-center px-1">
                <span className="text-xs font-bold text-destructive-foreground">
                  {chat.unreadCount! > 99 ? '99+' : chat.unreadCount}
                </span>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <h3 className={cn(
                  'font-semibold text-sm truncate',
                  hasUnread && 'text-foreground'
                )}>
                  {chat.name}
                </h3>
                {chat.type === 'event' && (
                  <Badge variant="secondary" className="text-xs px-1 py-0">E</Badge>
                )}
                {chat.type === 'sphere' && (
                  <Badge variant="secondary" className="text-xs px-1 py-0">S</Badge>
                )}
              </div>
              <span className="text-xs text-muted-foreground flex-shrink-0">
                {formatLastActivity(chat.lastActivity)}
              </span>
            </div>

            <p className={cn(
              'text-xs text-muted-foreground truncate',
              hasUnread && 'font-medium text-foreground'
            )}>
              {getLastMessage(chat)}
            </p>

            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users size={12} />
                <span>{chat.members.length}</span>
              </div>
              {chat.settings?.muteNotifications && (
                <Badge variant="outline" className="text-xs px-1 py-0">
                  🔇
                </Badge>
              )}
            </div>
          </div>
        </div>
      </button>
    )
  }

  return (
    <Card className={cn('flex flex-col h-full', className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-3">
          <div>
            <CardTitle className="text-lg">Grupy</CardTitle>
            <CardDescription>
              {chats.length} {chats.length === 1 ? 'grupa' : 'grup'}
            </CardDescription>
          </div>
          <Button size="sm" onClick={onCreateGroup}>
            <Plus size={18} className="mr-1" />
            Nowa
          </Button>
        </div>

        <div className="relative">
          <MagnifyingGlass 
            size={16} 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
          />
          <Input
            placeholder="Szukaj grup..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </CardHeader>

      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full">
          <div className="px-4 pb-4">
            {filteredChats.length === 0 ? (
              <div className="py-12 text-center">
                <Users size={48} className="mx-auto mb-3 text-muted-foreground" weight="duotone" />
                <p className="text-sm text-muted-foreground mb-4">
                  {searchQuery ? 'Nie znaleziono grup' : 'Brak grup'}
                </p>
                {!searchQuery && (
                  <Button size="sm" onClick={onCreateGroup}>
                    <Plus size={18} className="mr-2" />
                    Utwórz pierwszą grupę
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                {pinnedChats.length > 0 && (
                  <>
                    <div className="px-3 py-2 text-xs font-semibold text-muted-foreground flex items-center gap-2">
                      <PushPin size={14} weight="fill" />
                      Przypięte
                    </div>
                    {pinnedChats.map(chat => (
                      <ChatItem key={chat.id} chat={chat} />
                    ))}
                    {unpinnedChats.length > 0 && (
                      <Separator className="my-2" />
                    )}
                  </>
                )}

                {unpinnedChats.length > 0 && (
                  <>
                    {pinnedChats.length > 0 && (
                      <div className="px-3 py-2 text-xs font-semibold text-muted-foreground">
                        Wszystkie
                      </div>
                    )}
                    {unpinnedChats.map(chat => (
                      <ChatItem key={chat.id} chat={chat} />
                    ))}
                  </>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
