import { useEffect, useState } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import { 
  Bell, 
  BellSlash, 
  ChatCircleDots, 
  CalendarPlus, 
  Users, 
  Sparkle,
  Trophy,
  Target,
  CheckCircle,
  XCircle
} from '@phosphor-icons/react'

interface NotificationSettings {
  enabled: boolean
  messages: boolean
  events: boolean
  challenges: boolean
  achievements: boolean
  mentions: boolean
  followers: boolean
  sound: boolean
  desktop: boolean
}

interface NotificationManagerProps {
  onClose?: () => void
}

export function NotificationManager({ onClose }: NotificationManagerProps) {
  const [settings, setSettings] = useKV<NotificationSettings>('notification-settings', {
    enabled: true,
    messages: true,
    events: true,
    challenges: true,
    achievements: true,
    mentions: true,
    followers: true,
    sound: true,
    desktop: false
  })

  const [permissionStatus, setPermissionStatus] = useState<NotificationPermission>('default')
  const [isSupported, setIsSupported] = useState(false)

  useEffect(() => {
    if ('Notification' in window) {
      setIsSupported(true)
      setPermissionStatus(Notification.permission)
    }
  }, [])

  const requestPermission = async () => {
    if (!isSupported) {
      toast.error('Powiadomienia nie są wspierane przez tę przeglądarkę')
      return
    }

    try {
      const permission = await Notification.requestPermission()
      setPermissionStatus(permission)
      
      if (permission === 'granted') {
        setSettings((current) => ({
          enabled: current?.enabled ?? true,
          messages: current?.messages ?? true,
          events: current?.events ?? true,
          challenges: current?.challenges ?? true,
          achievements: current?.achievements ?? true,
          mentions: current?.mentions ?? true,
          followers: current?.followers ?? true,
          sound: current?.sound ?? true,
          desktop: true
        }))
        toast.success('Powiadomienia włączone!', {
          description: 'Będziesz otrzymywać powiadomienia o nowych wiadomościach i wydarzeniach'
        })
        
        new Notification('StyleSphere', {
          body: 'Powiadomienia są teraz włączone!',
          icon: '/favicon.ico',
          badge: '/favicon.ico',
          tag: 'test-notification'
        })
      } else if (permission === 'denied') {
        toast.error('Powiadomienia zostały zablokowane', {
          description: 'Możesz je włączyć w ustawieniach przeglądarki'
        })
      }
    } catch (error) {
      console.error('Błąd podczas żądania pozwolenia:', error)
      toast.error('Nie udało się włączyć powiadomień')
    }
  }

  const toggleSetting = (key: keyof NotificationSettings) => {
    setSettings((current) => {
      const defaultSettings: NotificationSettings = {
        enabled: true,
        messages: true,
        events: true,
        challenges: true,
        achievements: true,
        mentions: true,
        followers: true,
        sound: true,
        desktop: false
      }
      
      if (!current) return defaultSettings
      
      const newSettings = { ...current, [key]: !current[key] }
      
      if (key === 'enabled' && !newSettings.enabled) {
        return {
          ...newSettings,
          messages: false,
          events: false,
          challenges: false,
          achievements: false,
          mentions: false,
          followers: false
        }
      }
      
      if (key === 'desktop' && newSettings.desktop && permissionStatus !== 'granted') {
        requestPermission()
        return current
      }
      
      return newSettings
    })

    if (key === 'enabled') {
      if (settings?.enabled) {
        toast.info('Powiadomienia wyłączone')
      } else {
        toast.success('Powiadomienia włączone')
      }
    }
  }

  const getPermissionBadge = () => {
    if (!isSupported) {
      return <Badge variant="destructive">Nie wspierane</Badge>
    }
    
    switch (permissionStatus) {
      case 'granted':
        return <Badge className="bg-green-500"><CheckCircle size={14} className="mr-1" /> Włączone</Badge>
      case 'denied':
        return <Badge variant="destructive"><XCircle size={14} className="mr-1" /> Zablokowane</Badge>
      default:
        return <Badge variant="secondary">Nieaktywne</Badge>
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Bell size={20} weight="fill" className="text-white" />
            </div>
            <div>
              <CardTitle>Ustawienia powiadomień</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Zarządzaj sposobem otrzymywania powiadomień
              </p>
            </div>
          </div>
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              Zamknij
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg border border-primary/10">
          <div className="flex items-center gap-3">
            <Bell size={24} weight="duotone" className="text-primary" />
            <div>
              <Label htmlFor="main-notifications" className="text-base font-semibold cursor-pointer">
                Wszystkie powiadomienia
              </Label>
              <p className="text-xs text-muted-foreground">
                Włącz lub wyłącz wszystkie powiadomienia
              </p>
            </div>
          </div>
          <Switch
            id="main-notifications"
            checked={settings?.enabled || false}
            onCheckedChange={() => toggleSetting('enabled')}
          />
        </div>

        {settings?.enabled && (
          <>
            <Separator />

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Typy powiadomień
              </h3>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <ChatCircleDots size={20} weight="duotone" className="text-blue-500" />
                    <div>
                      <Label htmlFor="messages" className="cursor-pointer">
                        Nowe wiadomości
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Otrzymuj powiadomienia o nowych wiadomościach prywatnych
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="messages"
                    checked={settings?.messages || false}
                    onCheckedChange={() => toggleSetting('messages')}
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <CalendarPlus size={20} weight="duotone" className="text-green-500" />
                    <div>
                      <Label htmlFor="events" className="cursor-pointer">
                        Wydarzenia
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Przypomnienia o nadchodzących wydarzeniach i nowych zaproszeniach
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="events"
                    checked={settings?.events || false}
                    onCheckedChange={() => toggleSetting('events')}
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Target size={20} weight="duotone" className="text-orange-500" />
                    <div>
                      <Label htmlFor="challenges" className="cursor-pointer">
                        Wyzwania
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Aktualizacje postępu i nowe wyzwania
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="challenges"
                    checked={settings?.challenges || false}
                    onCheckedChange={() => toggleSetting('challenges')}
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Trophy size={20} weight="duotone" className="text-yellow-500" />
                    <div>
                      <Label htmlFor="achievements" className="cursor-pointer">
                        Osiągnięcia
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Odblokowane odznaki i kamienie milowe
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="achievements"
                    checked={settings?.achievements || false}
                    onCheckedChange={() => toggleSetting('achievements')}
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Sparkle size={20} weight="duotone" className="text-purple-500" />
                    <div>
                      <Label htmlFor="mentions" className="cursor-pointer">
                        Wzmianki
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Gdy ktoś wspomni o Tobie w poście lub komentarzu
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="mentions"
                    checked={settings?.mentions || false}
                    onCheckedChange={() => toggleSetting('mentions')}
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Users size={20} weight="duotone" className="text-pink-500" />
                    <div>
                      <Label htmlFor="followers" className="cursor-pointer">
                        Obserwujący
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Nowi obserwujący i zaproszenia do połączenia
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="followers"
                    checked={settings?.followers || false}
                    onCheckedChange={() => toggleSetting('followers')}
                  />
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Sposób dostarczania
              </h3>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Bell size={20} weight="duotone" className="text-indigo-500" />
                    <div>
                      <Label htmlFor="sound" className="cursor-pointer">
                        Dźwięk powiadomienia
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Odtwarzaj dźwięk przy nowych powiadomieniach
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="sound"
                    checked={settings?.sound || false}
                    onCheckedChange={() => toggleSetting('sound')}
                  />
                </div>

                <div className="p-4 bg-muted/50 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bell size={20} weight="duotone" className="text-primary" />
                      <div>
                        <Label htmlFor="desktop" className="cursor-pointer">
                          Powiadomienia systemowe
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          Wyświetlaj powiadomienia poza przeglądarką
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {getPermissionBadge()}
                      <Switch
                        id="desktop"
                        checked={settings?.desktop || false}
                        onCheckedChange={() => toggleSetting('desktop')}
                        disabled={!isSupported}
                      />
                    </div>
                  </div>

                  {permissionStatus === 'default' && isSupported && (
                    <Button
                      onClick={requestPermission}
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      <Bell size={16} className="mr-2" />
                      Włącz powiadomienia systemowe
                    </Button>
                  )}

                  {permissionStatus === 'denied' && (
                    <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                      <p className="text-xs text-destructive">
                        Powiadomienia zostały zablokowane. Odblokuj je w ustawieniach przeglądarki.
                      </p>
                    </div>
                  )}

                  {!isSupported && (
                    <div className="p-3 bg-muted border border-border rounded-lg">
                      <p className="text-xs text-muted-foreground">
                        Twoja przeglądarka nie wspiera powiadomień systemowych.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <Separator />

            <div className="p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg border border-blue-500/20">
              <div className="flex items-start gap-3">
                <Sparkle size={20} weight="fill" className="text-primary mt-0.5" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Wskazówka</p>
                  <p className="text-xs text-muted-foreground">
                    Włącz powiadomienia systemowe, aby nie przegapić ważnych wiadomości i wydarzeń, 
                    nawet gdy aplikacja jest zminimalizowana.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {!settings?.enabled && (
          <div className="py-12 text-center">
            <BellSlash size={48} weight="duotone" className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">Powiadomienia wyłączone</h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Włącz powiadomienia, aby być na bieżąco z wiadomościami, wydarzeniami i aktywnością w Twoich sferach.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
