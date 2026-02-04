import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Shield, Eye, Bell, Lock, Globe, Users } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface PrivacySettingsProps {
  settings: {
    profileVisibility: 'public' | 'friends' | 'private'
    showLocation: boolean
    showActivity: boolean
    showEmail: boolean
    allowMessages: 'everyone' | 'friends' | 'nobody'
    emailNotifications: boolean
    pushNotifications: boolean
    activityNotifications: boolean
    eventReminders: boolean
    weeklyDigest: boolean
  }
  onSave: (settings: any) => void
}

export function PrivacySettings({ settings: initialSettings, onSave }: PrivacySettingsProps) {
  const [settings, setSettings] = useState(initialSettings)
  const [hasChanges, setHasChanges] = useState(false)

  const handleChange = (key: string, value: any) => {
    setSettings({ ...settings, [key]: value })
    setHasChanges(true)
  }

  const handleSave = () => {
    onSave(settings)
    setHasChanges(false)
    toast.success('Ustawienia prywatności zapisane', {
      description: 'Twoje preferencje zostały zaktualizowane'
    })
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield size={24} weight="duotone" className="text-primary" />
            <div>
              <CardTitle>Prywatność profilu</CardTitle>
              <CardDescription>Kontroluj kto może widzieć Twoje informacje</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div>
              <Label className="text-base font-semibold mb-3 block">Widoczność profilu</Label>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe size={20} weight="duotone" />
                    <div>
                      <p className="font-medium">Publiczny</p>
                      <p className="text-sm text-muted-foreground">Wszyscy użytkownicy mogą zobaczyć Twój profil</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.profileVisibility === 'public'}
                    onCheckedChange={(checked) => handleChange('profileVisibility', checked ? 'public' : 'friends')}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Users size={20} weight="duotone" />
                    <div>
                      <p className="font-medium">Tylko znajomi</p>
                      <p className="text-sm text-muted-foreground">Tylko obserwujący mogą zobaczyć szczegóły</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.profileVisibility === 'friends'}
                    onCheckedChange={(checked) => handleChange('profileVisibility', checked ? 'friends' : 'public')}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Lock size={20} weight="duotone" />
                    <div>
                      <p className="font-medium">Prywatny</p>
                      <p className="text-sm text-muted-foreground">Tylko Ty możesz zobaczyć swój profil</p>
                    </div>
                  </div>
                  <Switch
                    checked={settings.profileVisibility === 'private'}
                    onCheckedChange={(checked) => handleChange('profileVisibility', checked ? 'private' : 'public')}
                  />
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <Label className="text-base font-semibold">Widoczność informacji</Label>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="show-location" className="flex-1 cursor-pointer">
                  <p className="font-medium">Pokazuj lokalizację</p>
                  <p className="text-sm text-muted-foreground">Inni mogą zobaczyć Twoją lokalizację</p>
                </Label>
                <Switch
                  id="show-location"
                  checked={settings.showLocation}
                  onCheckedChange={(checked) => handleChange('showLocation', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="show-activity" className="flex-1 cursor-pointer">
                  <p className="font-medium">Pokazuj aktywność</p>
                  <p className="text-sm text-muted-foreground">Wydarzenia i treningi będą widoczne</p>
                </Label>
                <Switch
                  id="show-activity"
                  checked={settings.showActivity}
                  onCheckedChange={(checked) => handleChange('showActivity', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="show-email" className="flex-1 cursor-pointer">
                  <p className="font-medium">Pokazuj email</p>
                  <p className="text-sm text-muted-foreground">Adres email w profilu publicznym</p>
                </Label>
                <Switch
                  id="show-email"
                  checked={settings.showEmail}
                  onCheckedChange={(checked) => handleChange('showEmail', checked)}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Bell size={24} weight="duotone" className="text-primary" />
            <div>
              <CardTitle>Powiadomienia</CardTitle>
              <CardDescription>Zarządzaj powiadomieniami i alertami</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="email-notifications" className="flex-1 cursor-pointer">
              <p className="font-medium">Powiadomienia email</p>
              <p className="text-sm text-muted-foreground">Otrzymuj ważne wiadomości na email</p>
            </Label>
            <Switch
              id="email-notifications"
              checked={settings.emailNotifications}
              onCheckedChange={(checked) => handleChange('emailNotifications', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="push-notifications" className="flex-1 cursor-pointer">
              <p className="font-medium">Powiadomienia push</p>
              <p className="text-sm text-muted-foreground">Powiadomienia w przeglądarce</p>
            </Label>
            <Switch
              id="push-notifications"
              checked={settings.pushNotifications}
              onCheckedChange={(checked) => handleChange('pushNotifications', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="activity-notifications" className="flex-1 cursor-pointer">
              <p className="font-medium">Aktywność społeczności</p>
              <p className="text-sm text-muted-foreground">Nowe posty, komentarze i reakcje</p>
            </Label>
            <Switch
              id="activity-notifications"
              checked={settings.activityNotifications}
              onCheckedChange={(checked) => handleChange('activityNotifications', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="event-reminders" className="flex-1 cursor-pointer">
              <p className="font-medium">Przypomnienia o wydarzeniach</p>
              <p className="text-sm text-muted-foreground">Powiadomienia przed wydarzeniami</p>
            </Label>
            <Switch
              id="event-reminders"
              checked={settings.eventReminders}
              onCheckedChange={(checked) => handleChange('eventReminders', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="weekly-digest" className="flex-1 cursor-pointer">
              <p className="font-medium">Tygodniowe podsumowanie</p>
              <p className="text-sm text-muted-foreground">Cotygodniowy raport aktywności</p>
            </Label>
            <Switch
              id="weekly-digest"
              checked={settings.weeklyDigest}
              onCheckedChange={(checked) => handleChange('weeklyDigest', checked)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Eye size={24} weight="duotone" className="text-primary" />
            <div>
              <CardTitle>Wiadomości</CardTitle>
              <CardDescription>Kto może do Ciebie pisać</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Wszyscy</p>
              <p className="text-sm text-muted-foreground">Każdy może wysłać wiadomość</p>
            </div>
            <Switch
              checked={settings.allowMessages === 'everyone'}
              onCheckedChange={(checked) => handleChange('allowMessages', checked ? 'everyone' : 'friends')}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Tylko znajomi</p>
              <p className="text-sm text-muted-foreground">Tylko obserwujący mogą pisać</p>
            </div>
            <Switch
              checked={settings.allowMessages === 'friends'}
              onCheckedChange={(checked) => handleChange('allowMessages', checked ? 'friends' : 'everyone')}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Nikt</p>
              <p className="text-sm text-muted-foreground">Wyłącz wszystkie wiadomości</p>
            </div>
            <Switch
              checked={settings.allowMessages === 'nobody'}
              onCheckedChange={(checked) => handleChange('allowMessages', checked ? 'nobody' : 'everyone')}
            />
          </div>
        </CardContent>
      </Card>

      {hasChanges && (
        <div className="flex justify-end gap-3 sticky bottom-4">
          <Button
            variant="outline"
            onClick={() => {
              setSettings(initialSettings)
              setHasChanges(false)
            }}
          >
            Anuluj
          </Button>
          <Button onClick={handleSave} className="premium-button">
            <Shield size={18} className="mr-2" />
            Zapisz zmiany
          </Button>
        </div>
      )}
    </div>
  )
}
