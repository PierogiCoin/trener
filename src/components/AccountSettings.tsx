import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { 
  EnvelopeSimple, 
  Bell, 
  ShieldCheck, 
  UserCircle, 
  Trash,
  Lock,
  Download,
  Key
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { useState } from 'react'

interface AccountSettingsProps {
  user: {
    name: string
    email: string
    isVerified: boolean
  }
  onUpdateEmail: (email: string) => void
  onUpdatePassword: (oldPassword: string, newPassword: string) => void
  onDeleteAccount: () => void
  onExportData: () => void
}

export function AccountSettings({ user, onUpdateEmail, onUpdatePassword, onDeleteAccount, onExportData }: AccountSettingsProps) {
  const [email, setEmail] = useState(user.email)
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleEmailChange = () => {
    if (!email || email === user.email) return
    
    if (!email.includes('@')) {
      toast.error('Nieprawidłowy adres email')
      return
    }

    onUpdateEmail(email)
    toast.success('Email zaktualizowany', {
      description: 'Wysłaliśmy link weryfikacyjny na nowy adres'
    })
  }

  const handlePasswordChange = () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error('Wypełnij wszystkie pola')
      return
    }

    if (newPassword !== confirmPassword) {
      toast.error('Hasła nie są identyczne')
      return
    }

    if (newPassword.length < 8) {
      toast.error('Hasło musi mieć minimum 8 znaków')
      return
    }

    onUpdatePassword(oldPassword, newPassword)
    setOldPassword('')
    setNewPassword('')
    setConfirmPassword('')
    toast.success('Hasło zmienione pomyślnie')
  }

  const handleExportData = () => {
    onExportData()
    toast.success('Eksport danych rozpoczęty', {
      description: 'Otrzymasz email z linkiem do pobrania w ciągu 24 godzin'
    })
  }

  const handleDeleteAccount = () => {
    if (!showDeleteConfirm) {
      setShowDeleteConfirm(true)
      return
    }

    onDeleteAccount()
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <UserCircle size={24} weight="duotone" className="text-primary" />
            <div>
              <CardTitle>Informacje o koncie</CardTitle>
              <CardDescription>Zarządzaj danymi logowania i bezpieczeństwem</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="username">Nazwa użytkownika</Label>
            <div className="flex items-center gap-2">
              <Input id="username" value={user.name} disabled className="flex-1" />
              <Badge variant="secondary">Nie można zmienić</Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Nazwa użytkownika jest stała i nie może zostać zmieniona
            </p>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="email">Adres email</Label>
              {user.isVerified ? (
                <Badge className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20">
                  <ShieldCheck size={14} className="mr-1" weight="fill" />
                  Zweryfikowany
                </Badge>
              ) : (
                <Badge variant="destructive">
                  Nie zweryfikowany
                </Badge>
              )}
            </div>
            <div className="flex gap-2">
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="twoj@email.com"
                className="flex-1"
              />
              <Button
                onClick={handleEmailChange}
                disabled={email === user.email || !email}
                variant="outline"
              >
                <EnvelopeSimple size={18} className="mr-2" />
                Zmień
              </Button>
            </div>
            {!user.isVerified && (
              <Button variant="link" className="p-0 h-auto text-xs" onClick={() => {
                toast.info('Link weryfikacyjny wysłany', {
                  description: 'Sprawdź swoją skrzynkę email'
                })
              }}>
                Wyślij ponownie link weryfikacyjny
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Key size={24} weight="duotone" className="text-primary" />
            <div>
              <CardTitle>Hasło</CardTitle>
              <CardDescription>Zmień hasło do swojego konta</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="old-password">Obecne hasło</Label>
            <Input
              id="old-password"
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="new-password">Nowe hasło</Label>
            <Input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
            />
            <p className="text-xs text-muted-foreground">
              Minimum 8 znaków, zalecamy użycie liter, cyfr i znaków specjalnych
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-password">Potwierdź nowe hasło</Label>
            <Input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <Button onClick={handlePasswordChange} className="w-full premium-button">
            <Lock size={18} className="mr-2" />
            Zmień hasło
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ShieldCheck size={24} weight="duotone" className="text-primary" />
            <div>
              <CardTitle>Bezpieczeństwo</CardTitle>
              <CardDescription>Dodatkowe opcje zabezpieczeń konta</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg border">
            <div className="flex-1">
              <p className="font-semibold">Uwierzytelnianie dwuskładnikowe</p>
              <p className="text-sm text-muted-foreground">
                Dodatkowa warstwa zabezpieczeń dla Twojego konta
              </p>
            </div>
            <Switch
              checked={twoFactorEnabled}
              onCheckedChange={(checked) => {
                setTwoFactorEnabled(checked)
                toast.success(
                  checked ? 'Uwierzytelnianie dwuskładnikowe włączone' : 'Uwierzytelnianie dwuskładnikowe wyłączone'
                )
              }}
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border">
            <div className="flex-1">
              <p className="font-semibold">Sesje aktywne</p>
              <p className="text-sm text-muted-foreground">
                Zarządzaj urządzeniami z dostępem do konta
              </p>
            </div>
            <Button variant="outline" size="sm">
              Wyloguj wszystkie
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Download size={24} weight="duotone" className="text-primary" />
            <div>
              <CardTitle>Twoje dane</CardTitle>
              <CardDescription>Pobierz kopię wszystkich swoich danych</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Otrzymasz archiwum ZIP zawierające wszystkie Twoje dane: profil, posty, 
            komentarze, wydarzenia i inne informacje. Proces może potrwać do 24 godzin.
          </p>
          <Button onClick={handleExportData} variant="outline" className="w-full">
            <Download size={18} className="mr-2" />
            Eksportuj moje dane
          </Button>
        </CardContent>
      </Card>

      <Card className="border-destructive/50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Trash size={24} weight="duotone" className="text-destructive" />
            <div>
              <CardTitle className="text-destructive">Strefa niebezpieczna</CardTitle>
              <CardDescription>Nieodwracalne działania na koncie</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-destructive">Ostrzeżenie:</span> Usunięcie konta jest 
              nieodwracalne. Wszystkie Twoje dane, posty, komentarze i historia aktywności 
              zostaną trwale usunięte.
            </p>
          </div>

          {showDeleteConfirm ? (
            <div className="space-y-3 p-4 border-2 border-destructive rounded-lg">
              <p className="font-semibold text-destructive">Czy na pewno chcesz usunąć konto?</p>
              <p className="text-sm text-muted-foreground">
                To działanie jest nieodwracalne. Po usunięciu konta nie będzie można go przywrócić.
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1"
                >
                  Anuluj
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleDeleteAccount}
                  className="flex-1"
                >
                  <Trash size={18} className="mr-2" />
                  Tak, usuń konto
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="destructive"
              onClick={() => setShowDeleteConfirm(true)}
              className="w-full"
            >
              <Trash size={18} className="mr-2" />
              Usuń konto na stałe
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
