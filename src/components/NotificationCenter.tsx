import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Bell, CheckCircle, CalendarPlus, ChatCircle, UserPlus, Gear, Archive } from '@phosphor-icons/react'
import { NotificationManager } from '@/components/NotificationManager'
import { NotificationHistory } from '@/components/NotificationHistory'

interface Notification {
  id: string
  type: 'event' | 'message' | 'match' | 'achievement'
  title: string
  description: string
  time: string
  read: boolean
}

interface NotificationCenterProps {
  notifications: Notification[]
  onMarkAsRead: (id: string) => void
  onMarkAllAsRead: () => void
  onNavigate?: (tab: string) => void
}

const NotificationIcon = ({ type }: { type: string }) => {
  const iconMap = {
    event: CalendarPlus,
    message: ChatCircle,
    match: UserPlus,
    achievement: CheckCircle
  }
  const Icon = iconMap[type as keyof typeof iconMap] || Bell
  return <Icon size={20} weight="duotone" />
}

export function NotificationCenter({ notifications, onMarkAsRead, onMarkAllAsRead, onNavigate }: NotificationCenterProps) {
  const [open, setOpen] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const unreadCount = notifications.filter(n => !n.read).length

  const handleNotificationClick = (notification: Notification) => {
    onMarkAsRead(notification.id)
    
    if (onNavigate) {
      if (notification.type === 'event') {
        setOpen(false)
        onNavigate('events')
      } else if (notification.type === 'match') {
        setOpen(false)
        onNavigate('people')
      } else if (notification.type === 'achievement') {
        setOpen(false)
        onNavigate('achievements')
      }
    }
  }

  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="sm" className="relative premium-button smooth-corners">
            <Bell size={20} weight="duotone" />
            <span className="hidden lg:inline ml-2">Powiadomienia</span>
            {unreadCount > 0 && (
              <Badge 
                className="absolute -top-1 -right-1 h-5 min-w-5 px-1 text-xs bg-destructive text-destructive-foreground animate-subtle-bounce pulse-glow smooth-corners"
              >
                {unreadCount}
              </Badge>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-96 p-0 shadow-floating luxury-card" align="end">
          <Card className="border-0 shadow-none">
            <CardHeader className="border-b pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Powiadomienia</CardTitle>
                  <CardDescription className="text-xs mt-1">
                    {unreadCount > 0 ? `${unreadCount} ${unreadCount === 1 ? 'nieprzeczytane' : 'nieprzeczytanych'}` : 'Brak nowych'}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-1">
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowHistory(true)
                      setOpen(false)
                    }}
                    className="h-8 w-8"
                  >
                    <Archive size={16} />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowSettings(true)
                      setOpen(false)
                    }}
                    className="h-8 w-8"
                  >
                    <Gear size={16} />
                  </Button>
                </div>
              </div>
              {unreadCount > 0 && (
                <>
                  <Separator className="my-3" />
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={onMarkAllAsRead}
                    className="w-full"
                  >
                    <CheckCircle size={16} className="mr-2" />
                    Oznacz wszystkie jako przeczytane
                  </Button>
                </>
              )}
            </CardHeader>
            <ScrollArea className="h-[400px]">
              <CardContent className="p-0">
                {notifications.length === 0 ? (
                  <div className="p-12 text-center text-muted-foreground">
                    <Bell size={48} className="mx-auto mb-4 opacity-50" weight="duotone" />
                    <p className="font-medium mb-1">Brak powiadomień</p>
                    <p className="text-xs">Powiadomienia pojawią się tutaj</p>
                  </div>
                ) : (
                  <div className="divide-y">
                    {notifications.slice(0, 10).map((notification) => (
                      <button
                        key={notification.id}
                        onClick={() => handleNotificationClick(notification)}
                        className={`w-full p-4 text-left hover:bg-muted/50 transition-colors ${
                          !notification.read ? 'bg-primary/5' : ''
                        }`}
                      >
                        <div className="flex gap-3">
                          <div className={`mt-1 flex-shrink-0 ${!notification.read ? 'text-primary' : 'text-muted-foreground'}`}>
                            <NotificationIcon type={notification.type} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p className={`text-sm font-medium ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                                {notification.title}
                              </p>
                              {!notification.read && (
                                <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                              {notification.description}
                            </p>
                            <p className="text-xs text-muted-foreground mt-2">
                              {notification.time}
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </ScrollArea>
            {notifications.length > 0 && (
              <>
                <Separator />
                <div className="p-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setShowHistory(true)
                      setOpen(false)
                    }}
                    className="w-full"
                  >
                    <Archive size={16} className="mr-2" />
                    Zobacz wszystkie powiadomienia
                  </Button>
                </div>
              </>
            )}
          </Card>
        </PopoverContent>
      </Popover>

      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="sr-only">
            <DialogTitle>Ustawienia powiadomień</DialogTitle>
          </DialogHeader>
          <NotificationManager onClose={() => setShowSettings(false)} />
        </DialogContent>
      </Dialog>

      <Dialog open={showHistory} onOpenChange={setShowHistory}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden p-0">
          <DialogHeader className="sr-only">
            <DialogTitle>Historia powiadomień</DialogTitle>
          </DialogHeader>
          <NotificationHistory 
            onClose={() => setShowHistory(false)}
            onNotificationClick={(notification) => {
              setShowHistory(false)
              if (onNavigate) {
                if (notification.type === 'event') {
                  onNavigate('events')
                } else if (notification.type === 'follower') {
                  onNavigate('following')
                } else if (notification.type === 'achievement') {
                  onNavigate('achievements')
                } else if (notification.type === 'challenge') {
                  onNavigate('challenges')
                }
              }
            }}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}
