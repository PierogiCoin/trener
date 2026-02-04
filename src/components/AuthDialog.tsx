import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Card } from '@/components/ui/card'
import { UserCircle, Lock, EnvelopeSimple, MapPin, Sparkle, Barbell } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { mockBackend } from '@/lib/mockBackend'

interface AuthDialogProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export function AuthDialog({ isOpen, onClose, onSuccess }: AuthDialogProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login')
  const [isLoading, setIsLoading] = useState(false)
  
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  })

  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    location: '',
    level: 'intermediate' as 'beginner' | 'intermediate' | 'advanced',
    accountType: 'user' as 'user' | 'trainer'
  })

  const handleLogin = async () => {
    if (!loginForm.email || !loginForm.password) {
      toast.error('Wypełnij wszystkie pola')
      return
    }

    setIsLoading(true)
    try {
      const result = await mockBackend.auth.login(loginForm.email, loginForm.password)
      
      if (result.success) {
        toast.success('Zalogowano pomyślnie!', {
          description: `Witaj z powrotem, ${result.user?.name}!`
        })
        onSuccess()
        onClose()
        
        setLoginForm({ email: '', password: '' })
      } else {
        toast.error('Błąd logowania', {
          description: result.error || 'Nieprawidłowe dane logowania'
        })
      }
    } catch (error) {
      toast.error('Błąd połączenia', {
        description: 'Nie udało się połączyć z serwerem'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegister = async () => {
    if (!registerForm.name || !registerForm.email || !registerForm.password || !registerForm.location) {
      toast.error('Wypełnij wszystkie pola')
      return
    }

    if (registerForm.name.length < 3) {
      toast.error('Imię i nazwisko musi mieć minimum 3 znaki')
      return
    }

    if (!registerForm.email.includes('@')) {
      toast.error('Podaj prawidłowy adres email')
      return
    }

    if (registerForm.password.length < 6) {
      toast.error('Hasło musi mieć minimum 6 znaków')
      return
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      toast.error('Hasła nie są identyczne')
      return
    }

    if (registerForm.location.length < 3) {
      toast.error('Lokalizacja musi mieć minimum 3 znaki')
      return
    }

    setIsLoading(true)
    try {
      const result = await mockBackend.auth.register({
        name: registerForm.name,
        email: registerForm.email,
        password: registerForm.password,
        location: registerForm.location,
        level: registerForm.level,
        accountType: registerForm.accountType
      })

      if (result.success) {
        const accountTypeName = registerForm.accountType === 'trainer' ? 'Trenera' : 'Użytkownika'
        toast.success('Konto utworzone!', {
          description: `Witaj w StyleSphere jako ${accountTypeName}, ${result.user?.name}!`
        })
        onSuccess()
        onClose()
        
        setRegisterForm({
          name: '',
          email: '',
          password: '',
          confirmPassword: '',
          location: '',
          level: 'intermediate',
          accountType: 'user'
        })
      } else {
        toast.error('Błąd rejestracji', {
          description: result.error || 'Nie udało się utworzyć konta'
        })
      }
    } catch (error) {
      toast.error('Błąd połączenia', {
        description: 'Nie udało się połączyć z serwerem'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSocialLogin = async (provider: 'google' | 'facebook') => {
    setIsLoading(true)
    try {
      const providerName = provider === 'google' ? 'Google' : 'Facebook'
      
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const demoUser = {
        name: `Użytkownik ${providerName}`,
        email: `user@${provider}.com`,
        location: 'Kraków, Stare Miasto',
        level: 'intermediate' as const,
        accountType: (activeTab === 'register' ? registerForm.accountType : 'user') as 'user' | 'trainer'
      }
      
      const result = await mockBackend.auth.register({
        ...demoUser,
        password: 'social-auth-' + Date.now()
      })

      if (result.success) {
        const accountTypeName = demoUser.accountType === 'trainer' ? 'Trenera' : 'Użytkownika'
        toast.success(`Zalogowano przez ${providerName}!`, {
          description: `Witaj w StyleSphere jako ${accountTypeName}, ${result.user?.name}!`
        })
        onSuccess()
        onClose()
      } else {
        toast.error('Błąd logowania', {
          description: `Nie udało się zalogować przez ${providerName}`
        })
      }
    } catch (error) {
      toast.error('Błąd połączenia', {
        description: 'Spróbuj ponownie'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl premium-gradient flex items-center justify-center">
              <Sparkle size={32} weight="fill" className="text-white" />
            </div>
          </div>
          <DialogTitle className="text-2xl text-center">StyleSphere</DialogTitle>
          <DialogDescription className="text-center">
            {activeTab === 'login' 
              ? 'Zaloguj się do swojego konta'
              : 'Utwórz nowe konto i dołącz do społeczności'
            }
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'login' | 'register')} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Logowanie</TabsTrigger>
            <TabsTrigger value="register">Rejestracja</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="space-y-4 mt-4">
            <div className="space-y-3">
              <Button 
                onClick={() => handleSocialLogin('google')}
                variant="outline"
                className="w-full h-11 relative overflow-hidden group hover:border-primary/50 transition-all duration-300"
                disabled={isLoading}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#4285f4]/5 to-[#34a853]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="font-medium">Kontynuuj z Google</span>
              </Button>

              <Button 
                onClick={() => handleSocialLogin('facebook')}
                variant="outline"
                className="w-full h-11 relative overflow-hidden group hover:border-[#1877f2]/50 transition-all duration-300"
                disabled={isLoading}
              >
                <div className="absolute inset-0 bg-[#1877f2]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="#1877f2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span className="font-medium">Kontynuuj z Facebook</span>
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Lub użyj email
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="login-email">Email</Label>
              <div className="relative">
                <EnvelopeSimple size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="login-email"
                  type="email"
                  placeholder="twoj@email.com"
                  className="pl-10"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="login-password">Hasło</Label>
              <div className="relative">
                <Lock size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                />
              </div>
            </div>

            <Button 
              onClick={handleLogin} 
              className="w-full premium-button"
              disabled={isLoading}
            >
              {isLoading ? 'Logowanie...' : 'Zaloguj się'}
            </Button>
          </TabsContent>

          <TabsContent value="register" className="space-y-4 mt-4">
            <div className="space-y-3">
              <Button 
                onClick={() => handleSocialLogin('google')}
                variant="outline"
                className="w-full h-11 relative overflow-hidden group hover:border-primary/50 transition-all duration-300"
                disabled={isLoading}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#4285f4]/5 to-[#34a853]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="font-medium">Zarejestruj przez Google</span>
              </Button>

              <Button 
                onClick={() => handleSocialLogin('facebook')}
                variant="outline"
                className="w-full h-11 relative overflow-hidden group hover:border-[#1877f2]/50 transition-all duration-300"
                disabled={isLoading}
              >
                <div className="absolute inset-0 bg-[#1877f2]/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="#1877f2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span className="font-medium">Zarejestruj przez Facebook</span>
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Lub wypełnij formularz
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-name">Imię i nazwisko</Label>
              <div className="relative">
                <UserCircle size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="register-name"
                  placeholder="Jan Kowalski"
                  className="pl-10"
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label>Typ konta</Label>
              <RadioGroup 
                value={registerForm.accountType} 
                onValueChange={(value) => setRegisterForm({ ...registerForm, accountType: value as 'user' | 'trainer' })}
                className="grid grid-cols-2 gap-3"
              >
                <Label htmlFor="account-user" className="cursor-pointer">
                  <RadioGroupItem value="user" id="account-user" className="sr-only peer" />
                  <Card className="p-4 border-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/50 transition-all duration-200 cursor-pointer">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center peer-data-[state=checked]:bg-primary/20">
                        <UserCircle size={24} weight="duotone" className="text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">Użytkownik</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Dołącz do społeczności</p>
                      </div>
                    </div>
                  </Card>
                </Label>

                <Label htmlFor="account-trainer" className="cursor-pointer">
                  <RadioGroupItem value="trainer" id="account-trainer" className="sr-only peer" />
                  <Card className="p-4 border-2 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/50 transition-all duration-200 cursor-pointer">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center peer-data-[state=checked]:bg-secondary/20">
                        <Barbell size={24} weight="duotone" className="text-secondary" />
                      </div>
                      <div>
                        <p className="font-semibold">Trener</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Prowadź sesje treningowe</p>
                      </div>
                    </div>
                  </Card>
                </Label>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-email">Email</Label>
              <div className="relative">
                <EnvelopeSimple size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="register-email"
                  type="email"
                  placeholder="twoj@email.com"
                  className="pl-10"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-password">Hasło</Label>
              <div className="relative">
                <Lock size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="register-password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10"
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-confirm-password">Potwierdź hasło</Label>
              <div className="relative">
                <Lock size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="register-confirm-password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10"
                  value={registerForm.confirmPassword}
                  onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-location">Lokalizacja</Label>
              <div className="relative">
                <MapPin size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="register-location"
                  placeholder="Kraków, Stare Miasto"
                  className="pl-10"
                  value={registerForm.location}
                  onChange={(e) => setRegisterForm({ ...registerForm, location: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-level">Poziom zaawansowania</Label>
              <Select 
                value={registerForm.level} 
                onValueChange={(v) => setRegisterForm({ 
                  ...registerForm, 
                  level: v as 'beginner' | 'intermediate' | 'advanced'
                })}
              >
                <SelectTrigger id="register-level">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Początkujący</SelectItem>
                  <SelectItem value="intermediate">Średnio zaawansowany</SelectItem>
                  <SelectItem value="advanced">Zaawansowany</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              onClick={handleRegister} 
              className="w-full premium-button"
              disabled={isLoading}
            >
              {isLoading ? 'Tworzenie konta...' : 'Utwórz konto'}
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
