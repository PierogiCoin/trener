import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, Avatar as AvatarRoot, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { PaperPlaneRight, MagnifyingGlass, X, ArrowLeft } from '@phosphor-icons/react'
import { Message, Conversation } from '@/types'

interface MessagingPanelProps {
  conversations: Conversation[]
  currentUserId: string
  onSendMessage: (conversationId: string, message: string) => void
  onClose: () => void
}

export function MessagingPanel({ 
  conversations, 
  currentUserId, 
  onSendMessage,
  onClose 
}: MessagingPanelProps) {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(
    conversations[0]?.id || null
  )
  const [messageText, setMessageText] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const messageInputRef = useRef<HTMLInputElement>(null)

  const handleSendMessage = () => {
    if (!messageText.trim() || !selectedConversation) return
    onSendMessage(selectedConversation, messageText)
    setMessageText('')
    messageInputRef.current?.focus()
  }

  const activeConversation = conversations.find(c => c.id === selectedConversation)
  
  const filteredConversations = conversations.filter(c =>
    c.participantName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscKey, true)
    return () => window.removeEventListener('keydown', handleEscKey, true)
  }, [onClose])

  useEffect(() => {
    if (activeConversation && messageInputRef.current) {
      messageInputRef.current.focus()
    }
  }, [activeConversation])

  return (
    <div className="fixed inset-0 bg-background z-[100] flex flex-col animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="messaging-panel-title">
      <div className="border-b surface-glass sticky top-0 z-50 elevated-3 backdrop-blur-strong">
        <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              className="btn-scale hover:bg-primary/10"
              aria-label="Wróć do aplikacji"
            >
              <ArrowLeft size={24} weight="bold" />
            </Button>
            <div className="flex-1">
              <h2 id="messaging-panel-title" className="text-xl sm:text-2xl font-bold text-gradient">Wiadomości</h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {conversations.length} {conversations.length === 1 ? 'rozmowa' : 'rozmów'}
              </p>
            </div>
            <Badge variant="secondary" className="hidden sm:flex text-xs font-mono smooth-corners">
              ESC
            </Badge>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              className="btn-scale hover:bg-destructive/10 hover:text-destructive"
              aria-label="Zamknij panel wiadomości"
            >
              <X size={24} />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-full md:w-80 border-r bg-muted/30 flex flex-col backdrop-blur-sm">
          <div className="p-4 border-b bg-card/50">
            <div className="relative">
              <MagnifyingGlass 
                size={18} 
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors" 
              />
              <Input
                placeholder="Szukaj rozmów..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 smooth-corners focus-ring-custom"
              />
            </div>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {filteredConversations.length > 0 ? (
                filteredConversations.map((conversation, index) => (
                  <button
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation.id)}
                    className={`w-full p-3 smooth-corners text-left transition-all duration-200 micro-interaction ${
                      selectedConversation === conversation.id
                        ? 'bg-primary/10 border border-primary/20 shadow-sm'
                        : 'hover:bg-muted hover:shadow-sm border border-transparent'
                    }`}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-center gap-3">
                      <AvatarRoot className="h-10 w-10 ring-2 ring-primary/10">
                        <AvatarFallback className="bg-gradient-to-br from-primary/20 to-secondary/20 text-primary font-semibold">
                          {conversation.participantName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </AvatarRoot>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium truncate">{conversation.participantName}</p>
                          {conversation.unreadCount > 0 && (
                            <Badge variant="default" className="h-5 min-w-5 px-1 text-xs animate-subtle-bounce smooth-corners">
                              {conversation.unreadCount}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {conversation.lastMessage}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {conversation.lastMessageTime}
                        </p>
                      </div>
                    </div>
                  </button>
                ))
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  <p className="text-sm">Nie znaleziono rozmów</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        <div className="flex-1 flex flex-col bg-gradient-mesh">
          {activeConversation ? (
            <>
              <div className="border-b p-4 bg-card/50 backdrop-blur-sm elevated-1">
                <div className="flex items-center gap-3">
                  <AvatarRoot className="h-10 w-10 ring-2 ring-secondary/20">
                    <AvatarFallback className="bg-gradient-to-br from-secondary/20 to-accent/20 text-secondary font-semibold">
                      {activeConversation.participantName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </AvatarRoot>
                  <div>
                    <p className="font-semibold">{activeConversation.participantName}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                      {activeConversation.participantSphere}
                    </p>
                  </div>
                </div>
              </div>

              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4 max-w-3xl mx-auto">
                  {activeConversation.messages.map((message, index) => (
                    <div
                      key={message.id}
                      className={`flex animate-fade-in ${message.senderId === currentUserId ? 'justify-end' : 'justify-start'}`}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div
                        className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl shadow-sm transition-all duration-200 hover:shadow-md ${
                          message.senderId === currentUserId
                            ? 'bg-gradient-to-br from-primary to-primary/90 text-primary-foreground'
                            : 'bg-card border border-border'
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.text}</p>
                        <p className={`text-xs mt-1 ${
                          message.senderId === currentUserId
                            ? 'text-primary-foreground/70'
                            : 'text-muted-foreground'
                        }`}>
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="border-t p-4 bg-card/50 backdrop-blur-sm elevated-1">
                <div className="flex gap-2 max-w-3xl mx-auto">
                  <Input
                    ref={messageInputRef}
                    placeholder="Napisz wiadomość..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                    className="smooth-corners focus-ring-custom"
                    autoFocus
                  />
                  <Button 
                    onClick={handleSendMessage} 
                    disabled={!messageText.trim()}
                    className="premium-button smooth-corners"
                  >
                    <PaperPlaneRight size={18} weight="fill" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Naciśnij Enter aby wysłać
                </p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground animate-fade-in">
              <div className="text-center max-w-sm p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <PaperPlaneRight size={32} weight="duotone" className="text-primary" />
                </div>
                <p className="text-lg font-medium mb-2">Wybierz rozmowę</p>
                <p className="text-sm">Rozpocznij konwersację z kimś z Twojej sfery</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
