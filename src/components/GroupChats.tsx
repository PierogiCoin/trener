import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { 
  ChatCircleDots, 
  PaperPlaneRight,
  Users,
  X,
  Image as ImageIcon
} from '@phosphor-icons/react'
import { useKV } from '@github/spark/hooks'
import { toast } from 'sonner'

interface GroupChatMessage {
  id: string
  userId: string
  userName: string
  text: string
  timestamp: string
  imageUrl?: string
}

interface GroupChat {
  id: string
  eventId: string
  eventTitle: string
  participants: Array<{ id: string; name: string }>
  messages: GroupChatMessage[]
  unreadCount: number
}

interface GroupChatsProps {
  events: any[]
  currentUserId: string
  currentUserName: string
}

export function GroupChats({ events, currentUserId, currentUserName }: GroupChatsProps) {
  const [groupChats, setGroupChats] = useKV<GroupChat[]>('group-chats', [])
  const [activeChat, setActiveChat] = useState<string | null>(null)
  const [message, setMessage] = useState('')

  const createGroupChat = (event: any) => {
    const existing = groupChats?.find(gc => gc.eventId === event.id)
    if (existing) {
      setActiveChat(existing.id)
      return
    }

    const newChat: GroupChat = {
      id: `chat-${Date.now()}`,
      eventId: event.id,
      eventTitle: event.title,
      participants: [{ id: currentUserId, name: currentUserName }],
      messages: [{
        id: `msg-${Date.now()}`,
        userId: 'system',
        userName: 'System',
        text: `Czat grupowy dla wydarzenia "${event.title}" został utworzony!`,
        timestamp: new Date().toISOString()
      }],
      unreadCount: 0
    }

    setGroupChats((current) => [...(current || []), newChat])
    setActiveChat(newChat.id)
    toast.success('Czat grupowy utworzony!')
  }

  const sendMessage = (chatId: string) => {
    if (!message.trim()) return

    setGroupChats((current) =>
      (current || []).map(chat => {
        if (chat.id === chatId) {
          return {
            ...chat,
            messages: [
              ...chat.messages,
              {
                id: `msg-${Date.now()}`,
                userId: currentUserId,
                userName: currentUserName,
                text: message,
                timestamp: new Date().toISOString()
              }
            ]
          }
        }
        return chat
      })
    )

    setMessage('')
  }

  const activeChatData = groupChats?.find(gc => gc.id === activeChat)

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ChatCircleDots size={24} weight="duotone" className="text-primary" />
            Czaty grupowe
          </CardTitle>
          <CardDescription>
            Czaty dla uczestników wydarzeń
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {groupChats && groupChats.length > 0 ? (
              groupChats.map(chat => (
                <button
                  key={chat.id}
                  onClick={() => setActiveChat(chat.id)}
                  className={`w-full p-3 rounded-lg text-left transition-all ${
                    activeChat === chat.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted/50 hover:bg-muted'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">{chat.eventTitle}</span>
                    {chat.unreadCount > 0 && (
                      <Badge variant="destructive" className="h-5 min-w-5 px-1 text-xs">
                        {chat.unreadCount}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs opacity-80">
                    <Users size={14} />
                    {chat.participants.length} uczestników
                  </div>
                  {chat.messages.length > 0 && (
                    <p className="text-xs mt-1 opacity-70 truncate">
                      {chat.messages[chat.messages.length - 1].text}
                    </p>
                  )}
                </button>
              ))
            ) : (
              <div className="text-center py-8 space-y-4">
                <ChatCircleDots size={48} weight="duotone" className="mx-auto text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Brak czatów grupowych. Utwórz czat dla wydarzenia!
                  </p>
                </div>
              </div>
            )}
          </div>

          <Separator className="my-4" />

          <div>
            <h3 className="text-sm font-semibold mb-2">Dostępne wydarzenia</h3>
            <div className="space-y-2">
              {events.slice(0, 3).map(event => (
                <Button
                  key={event.id}
                  onClick={() => createGroupChat(event)}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-left h-auto py-2"
                >
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{event.title}</div>
                    <div className="text-xs text-muted-foreground">{event.date}</div>
                  </div>
                  <ChatCircleDots size={16} />
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        {activeChatData ? (
          <>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{activeChatData.eventTitle}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <Users size={14} />
                    {activeChatData.participants.length} uczestników
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveChat(null)}
                >
                  <X size={18} />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96 pr-4 mb-4">
                <div className="space-y-4">
                  {activeChatData.messages.map(msg => (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${
                        msg.userId === currentUserId ? 'flex-row-reverse' : ''
                      }`}
                    >
                      {msg.userId !== 'system' && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">
                            {msg.userName.substring(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={`flex-1 max-w-xs ${
                          msg.userId === 'system' ? 'text-center' : ''
                        }`}
                      >
                        {msg.userId === 'system' ? (
                          <div className="bg-muted/50 rounded-lg p-2 text-xs text-muted-foreground">
                            {msg.text}
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-semibold">
                                {msg.userName}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(msg.timestamp).toLocaleTimeString('pl-PL', {
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                            <div
                              className={`p-3 rounded-lg ${
                                msg.userId === currentUserId
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-muted'
                              }`}
                            >
                              <p className="text-sm">{msg.text}</p>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="flex gap-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Napisz wiadomość..."
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey && activeChat) {
                      e.preventDefault()
                      sendMessage(activeChat)
                    }
                  }}
                />
                <Button
                  onClick={() => activeChat && sendMessage(activeChat)}
                  disabled={!message.trim()}
                  className="btn-scale"
                >
                  <PaperPlaneRight size={18} />
                </Button>
              </div>
            </CardContent>
          </>
        ) : (
          <div className="flex items-center justify-center h-full p-12">
            <div className="text-center space-y-4">
              <ChatCircleDots size={64} weight="duotone" className="mx-auto text-muted-foreground" />
              <div>
                <h3 className="font-semibold mb-2">Wybierz czat</h3>
                <p className="text-sm text-muted-foreground">
                  Wybierz czat z listy lub utwórz nowy dla wydarzenia
                </p>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
