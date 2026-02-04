import { useState, useRef } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { UserProfile } from '@/types'
import { Camera, User, Lock, Globe, Plus, X, InstagramLogo, FacebookLogo, TwitterLogo, LinkedinLogo, Image as ImageIcon } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { PhotoGalleryManager } from '@/components/PhotoGalleryManager'

interface EditProfileDialogProps {
  isOpen: boolean
  onClose: () => void
  profile: UserProfile
  onSave: (profile: UserProfile) => void
}

export function EditProfileDialog({ isOpen, onClose, profile, onSave }: EditProfileDialogProps) {
  const [formData, setFormData] = useState<UserProfile>(profile)
  const [newInterest, setNewInterest] = useState('')
  const [newActivity, setNewActivity] = useState('')
  const [newGoal, setNewGoal] = useState('')
  const [avatarPreview, setAvatarPreview] = useState<string | undefined>(profile.avatar)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAvatarClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Plik jest za duży', {
          description: 'Maksymalny rozmiar zdjęcia to 5 MB'
        })
        return
      }

      if (!file.type.startsWith('image/')) {
        toast.error('Nieprawidłowy typ pliku', {
          description: 'Proszę wybrać plik obrazu'
        })
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result as string
        setAvatarPreview(base64String)
        setFormData({ ...formData, avatar: base64String })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddInterest = () => {
    if (newInterest.trim()) {
      const interests = formData.interests || []
      if (interests.length >= 10) {
        toast.error('Możesz dodać maksymalnie 10 zainteresowań')
        return
      }
      setFormData({
        ...formData,
        interests: [...interests, newInterest.trim()]
      })
      setNewInterest('')
    }
  }

  const handleRemoveInterest = (index: number) => {
    const interests = formData.interests || []
    setFormData({
      ...formData,
      interests: interests.filter((_, i) => i !== index)
    })
  }

  const handleAddActivity = () => {
    if (newActivity.trim()) {
      const activities = formData.favoriteActivities || []
      if (activities.length >= 10) {
        toast.error('Możesz dodać maksymalnie 10 aktywności')
        return
      }
      setFormData({
        ...formData,
        favoriteActivities: [...activities, newActivity.trim()]
      })
      setNewActivity('')
    }
  }

  const handleRemoveActivity = (index: number) => {
    const activities = formData.favoriteActivities || []
    setFormData({
      ...formData,
      favoriteActivities: activities.filter((_, i) => i !== index)
    })
  }

  const handleAddGoal = () => {
    if (newGoal.trim()) {
      const goals = formData.goals || []
      if (goals.length >= 5) {
        toast.error('Możesz dodać maksymalnie 5 celów')
        return
      }
      setFormData({
        ...formData,
        goals: [...goals, newGoal.trim()]
      })
      setNewGoal('')
    }
  }

  const handleRemoveGoal = (index: number) => {
    const goals = formData.goals || []
    setFormData({
      ...formData,
      goals: goals.filter((_, i) => i !== index)
    })
  }

  const handleSave = () => {
    if (!formData.name?.trim()) {
      toast.error('Imię i nazwisko jest wymagane')
      return
    }

    if (formData.name.trim().length < 3) {
      toast.error('Imię i nazwisko musi mieć minimum 3 znaki')
      return
    }

    if (!formData.location?.trim()) {
      toast.error('Lokalizacja jest wymagana')
      return
    }

    if (formData.location.trim().length < 3) {
      toast.error('Lokalizacja musi mieć minimum 3 znaki')
      return
    }

    if (formData.bio && formData.bio.length > 500) {
      toast.error('Bio może mieć maksymalnie 500 znaków')
      return
    }

    if (formData.phone && !/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      toast.error('Nieprawidłowy numer telefonu')
      return
    }

    if (formData.website && !formData.website.startsWith('http')) {
      toast.error('Adres strony www musi zaczynać się od http:// lub https://')
      return
    }

    onSave(formData)
    toast.success('Profil zaktualizowany!', {
      description: 'Twoje zmiany zostały zapisane'
    })
    onClose()
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Edytuj profil</DialogTitle>
          <DialogDescription>
            Uzupełnij swój profil, aby inni mogli Cię lepiej poznać
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="basic">Podstawowe</TabsTrigger>
            <TabsTrigger value="photos">
              <ImageIcon size={16} className="mr-2" />
              Zdjęcia
            </TabsTrigger>
            <TabsTrigger value="about">O mnie</TabsTrigger>
            <TabsTrigger value="social">Social media</TabsTrigger>
            <TabsTrigger value="privacy">Prywatność</TabsTrigger>
          </TabsList>

          <TabsContent value="photos" className="space-y-6 mt-6">
            <PhotoGalleryManager
              avatar={formData.avatar}
              coverPhoto={formData.coverPhoto}
              photoGallery={formData.photoGallery || []}
              onUpdateAvatar={(url) => setFormData({ ...formData, avatar: url })}
              onUpdateCoverPhoto={(url) => setFormData({ ...formData, coverPhoto: url })}
              onUpdateGallery={(photos) => setFormData({ ...formData, photoGallery: photos })}
            />
          </TabsContent>

          <TabsContent value="basic" className="space-y-6 mt-6">
            <div className="flex flex-col items-center gap-4">
              <div className="relative group">
                <Avatar className="w-32 h-32 cursor-pointer ring-4 ring-background shadow-lg" onClick={handleAvatarClick}>
                  <AvatarImage src={avatarPreview} alt={formData.name} />
                  <AvatarFallback className="text-3xl bg-gradient-to-br from-primary to-secondary text-white">
                    {getInitials(formData.name)}
                  </AvatarFallback>
                </Avatar>
                <div 
                  className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  onClick={handleAvatarClick}
                >
                  <Camera size={32} weight="fill" className="text-white" />
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
              <p className="text-sm text-muted-foreground">Kliknij, aby zmienić zdjęcie profilowe (max 5 MB)</p>
            </div>

            <Separator />

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Imię i nazwisko *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jan Kowalski"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Lokalizacja *</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Kraków, Stare Miasto"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="level">Poziom zaawansowania</Label>
                <Select
                  value={formData.level}
                  onValueChange={(v) => setFormData({ ...formData, level: v as any })}
                >
                  <SelectTrigger id="level">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Początkujący</SelectItem>
                    <SelectItem value="intermediate">Średnio zaawansowany</SelectItem>
                    <SelectItem value="advanced">Zaawansowany</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Płeć</Label>
                <Select
                  value={formData.gender || 'prefer-not-to-say'}
                  onValueChange={(v) => setFormData({ ...formData, gender: v as any })}
                >
                  <SelectTrigger id="gender">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Mężczyzna</SelectItem>
                    <SelectItem value="female">Kobieta</SelectItem>
                    <SelectItem value="other">Inna</SelectItem>
                    <SelectItem value="prefer-not-to-say">Wolę nie podawać</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthDate">Data urodzenia</Label>
                <Input
                  id="birthDate"
                  type="date"
                  value={formData.birthDate || ''}
                  onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Numer telefonu</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone || ''}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+48 123 456 789"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="about" className="space-y-6 mt-6">
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={formData.bio || ''}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Napisz coś o sobie..."
                className="min-h-32 resize-none"
                maxLength={500}
              />
              <p className="text-xs text-muted-foreground text-right">
                {formData.bio?.length || 0}/500 znaków
              </p>
            </div>

            <Separator />

            <div className="space-y-4">
              <div>
                <Label>Zainteresowania</Label>
                <p className="text-sm text-muted-foreground mb-2">
                  Dodaj swoje hobby i zainteresowania
                </p>
                <div className="flex gap-2 mb-3">
                  <Input
                    value={newInterest}
                    onChange={(e) => setNewInterest(e.target.value)}
                    placeholder="np. Fotografia, Gotowanie..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        handleAddInterest()
                      }
                    }}
                  />
                  <Button type="button" onClick={handleAddInterest} variant="outline">
                    <Plus size={18} />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.interests?.map((interest, index) => (
                    <Badge key={index} variant="secondary" className="pl-3 pr-1 py-1.5">
                      {interest}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-auto p-1 ml-1 hover:bg-destructive/20"
                        onClick={() => handleRemoveInterest(index)}
                      >
                        <X size={14} />
                      </Button>
                    </Badge>
                  ))}
                  {(!formData.interests || formData.interests.length === 0) && (
                    <p className="text-sm text-muted-foreground">Brak zainteresowań</p>
                  )}
                </div>
              </div>

              <Separator />

              <div>
                <Label>Ulubione aktywności</Label>
                <p className="text-sm text-muted-foreground mb-2">
                  Co lubisz robić w wolnym czasie?
                </p>
                <div className="flex gap-2 mb-3">
                  <Input
                    value={newActivity}
                    onChange={(e) => setNewActivity(e.target.value)}
                    placeholder="np. Bieganie, Wspinaczka..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        handleAddActivity()
                      }
                    }}
                  />
                  <Button type="button" onClick={handleAddActivity} variant="outline">
                    <Plus size={18} />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.favoriteActivities?.map((activity, index) => (
                    <Badge key={index} variant="secondary" className="pl-3 pr-1 py-1.5">
                      {activity}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-auto p-1 ml-1 hover:bg-destructive/20"
                        onClick={() => handleRemoveActivity(index)}
                      >
                        <X size={14} />
                      </Button>
                    </Badge>
                  ))}
                  {(!formData.favoriteActivities || formData.favoriteActivities.length === 0) && (
                    <p className="text-sm text-muted-foreground">Brak aktywności</p>
                  )}
                </div>
              </div>

              <Separator />

              <div>
                <Label>Moje cele</Label>
                <p className="text-sm text-muted-foreground mb-2">
                  Co chcesz osiągnąć?
                </p>
                <div className="flex gap-2 mb-3">
                  <Input
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                    placeholder="np. Przebiec maraton, Nauczyć się wspinać..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        handleAddGoal()
                      }
                    }}
                  />
                  <Button type="button" onClick={handleAddGoal} variant="outline">
                    <Plus size={18} />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.goals?.map((goal, index) => (
                    <Badge key={index} variant="secondary" className="pl-3 pr-1 py-1.5">
                      {goal}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-auto p-1 ml-1 hover:bg-destructive/20"
                        onClick={() => handleRemoveGoal(index)}
                      >
                        <X size={14} />
                      </Button>
                    </Badge>
                  ))}
                  {(!formData.goals || formData.goals.length === 0) && (
                    <p className="text-sm text-muted-foreground">Brak celów</p>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="social" className="space-y-6 mt-6">
            <div className="space-y-2">
              <Label htmlFor="website">Strona internetowa</Label>
              <Input
                id="website"
                type="url"
                value={formData.website || ''}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="https://twoja-strona.pl"
              />
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Social media</h3>

              <div className="space-y-2">
                <Label htmlFor="facebook" className="flex items-center gap-2">
                  <FacebookLogo size={20} weight="fill" className="text-[#1877F2]" />
                  Facebook
                </Label>
                <Input
                  id="facebook"
                  value={formData.socialLinks?.facebook || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialLinks: { ...formData.socialLinks, facebook: e.target.value }
                  })}
                  placeholder="https://facebook.com/twojprofil"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instagram" className="flex items-center gap-2">
                  <InstagramLogo size={20} weight="fill" className="text-[#E4405F]" />
                  Instagram
                </Label>
                <Input
                  id="instagram"
                  value={formData.socialLinks?.instagram || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialLinks: { ...formData.socialLinks, instagram: e.target.value }
                  })}
                  placeholder="https://instagram.com/twojprofil"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="twitter" className="flex items-center gap-2">
                  <TwitterLogo size={20} weight="fill" className="text-[#1DA1F2]" />
                  Twitter / X
                </Label>
                <Input
                  id="twitter"
                  value={formData.socialLinks?.twitter || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialLinks: { ...formData.socialLinks, twitter: e.target.value }
                  })}
                  placeholder="https://twitter.com/twojprofil"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="linkedin" className="flex items-center gap-2">
                  <LinkedinLogo size={20} weight="fill" className="text-[#0A66C2]" />
                  LinkedIn
                </Label>
                <Input
                  id="linkedin"
                  value={formData.socialLinks?.linkedin || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    socialLinks: { ...formData.socialLinks, linkedin: e.target.value }
                  })}
                  placeholder="https://linkedin.com/in/twojprofil"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="privacy" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Lock size={20} weight="duotone" />
                  Ustawienia prywatności
                </CardTitle>
                <CardDescription>
                  Kontroluj, co inni mogą zobaczyć w Twoim profilu
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="show-email">Pokaż adres email</Label>
                    <p className="text-sm text-muted-foreground">
                      Inni użytkownicy będą widzieć Twój email
                    </p>
                  </div>
                  <Switch
                    id="show-email"
                    checked={formData.visibility?.showEmail || false}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      visibility: { ...formData.visibility, showEmail: checked }
                    })}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="show-phone">Pokaż numer telefonu</Label>
                    <p className="text-sm text-muted-foreground">
                      Inni użytkownicy będą widzieć Twój numer telefonu
                    </p>
                  </div>
                  <Switch
                    id="show-phone"
                    checked={formData.visibility?.showPhone || false}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      visibility: { ...formData.visibility, showPhone: checked }
                    })}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="show-birthdate">Pokaż datę urodzenia</Label>
                    <p className="text-sm text-muted-foreground">
                      Inni użytkownicy będą widzieć Twoją datę urodzenia
                    </p>
                  </div>
                  <Switch
                    id="show-birthdate"
                    checked={formData.visibility?.showBirthDate || false}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      visibility: { ...formData.visibility, showBirthDate: checked }
                    })}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="show-location">Pokaż dokładną lokalizację</Label>
                    <p className="text-sm text-muted-foreground">
                      Inni użytkownicy będą widzieć Twoją dokładną lokalizację
                    </p>
                  </div>
                  <Switch
                    id="show-location"
                    checked={formData.visibility?.showLocation !== false}
                    onCheckedChange={(checked) => setFormData({
                      ...formData,
                      visibility: { ...formData.visibility, showLocation: checked }
                    })}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Anuluj
          </Button>
          <Button onClick={handleSave} className="premium-button">
            <User size={18} className="mr-2" />
            Zapisz zmiany
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
