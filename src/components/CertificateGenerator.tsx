import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Images, 
  DownloadSimple,
  Trophy,
  Certificate as CertIcon,
  FilePdf
} from '@phosphor-icons/react'
import { toast } from 'sonner'

interface CertificateGeneratorProps {
  userName: string
  achievements: any[]
  goals: any[]
  stats: any
}

export function CertificateGenerator({ userName, achievements, goals, stats }: CertificateGeneratorProps) {
  const generateCertificate = (type: 'achievement' | 'goal', item: any) => {
    const canvas = document.createElement('canvas')
    canvas.width = 1200
    canvas.height = 800
    const ctx = canvas.getContext('2d')
    
    if (!ctx) return

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, '#8b5cf6')
    gradient.addColorStop(0.5, '#06b6d4')
    gradient.addColorStop(1, '#f59e0b')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, 20)
    ctx.fillRect(0, canvas.height - 20, canvas.width, 20)
    
    ctx.fillStyle = '#1f2937'
    ctx.font = 'bold 48px Inter, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('CERTYFIKAT OSIĄGNIĘCIA', canvas.width / 2, 100)
    
    ctx.font = '24px Inter, sans-serif'
    ctx.fillText('StyleSphere - Społeczność Aktywnych', canvas.width / 2, 150)
    
    ctx.font = '32px Inter, sans-serif'
    ctx.fillText('Niniejszym certyfikat potwierdza, że', canvas.width / 2, 250)
    
    ctx.font = 'bold 64px Inter, sans-serif'
    ctx.fillStyle = '#8b5cf6'
    ctx.fillText(userName, canvas.width / 2, 350)
    
    ctx.fillStyle = '#1f2937'
    ctx.font = '32px Inter, sans-serif'
    if (type === 'achievement') {
      ctx.fillText(`odblokowal osiągnięcie: "${item.title}"`, canvas.width / 2, 450)
    } else {
      ctx.fillText(`ukończył cel: "${item.title}"`, canvas.width / 2, 450)
    }
    
    ctx.font = '24px Inter, sans-serif'
    ctx.fillStyle = '#6b7280'
    ctx.fillText(new Date().toLocaleDateString('pl-PL', { 
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }), canvas.width / 2, 550)
    
    ctx.font = 'bold 18px Inter, sans-serif'
    ctx.fillStyle = '#8b5cf6'
    ctx.fillText(`Punkty: ${stats.totalPoints} | Seria: ${stats.currentStreak} dni`, canvas.width / 2, 650)
    
    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `certyfikat-${item.title.replace(/\s+/g, '-').toLowerCase()}.png`
      link.click()
      URL.revokeObjectURL(url)
      
      toast.success('Certyfikat wygenerowany!', {
        description: 'Plik PNG został pobrany'
      })
    })
  }

  const unlockedAchievements = achievements.filter(a => a.unlockedAt)
  const completedGoals = goals.filter(g => g.completedAt)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CertIcon size={24} weight="duotone" className="text-primary" />
            Generator certyfikatów
          </CardTitle>
          <CardDescription>
            Wygeneruj certyfikaty PDF dla swoich osiągnięć i celów
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Trophy size={20} weight="duotone" />
              Osiągnięcia ({unlockedAchievements.length})
            </h3>
            {unlockedAchievements.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-3">
                {unlockedAchievements.map(achievement => (
                  <div
                    key={achievement.id}
                    className="p-4 border rounded-lg flex items-center justify-between hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="font-semibold">{achievement.title}</div>
                      <div className="text-sm text-muted-foreground">{achievement.description}</div>
                      <Badge variant="secondary" className="mt-2">
                        {achievement.unlockedAt}
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => generateCertificate('achievement', achievement)}
                      className="btn-scale ml-2"
                    >
                      <FilePdf size={16} className="mr-1" />
                      Pobierz
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Brak odblokowanych osiągnięć. Wykonuj zadania aby zdobywać certyfikaty!
              </p>
            )}
          </div>

          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Trophy size={20} weight="duotone" />
              Ukończone cele ({completedGoals.length})
            </h3>
            {completedGoals.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-3">
                {completedGoals.map(goal => (
                  <div
                    key={goal.id}
                    className="p-4 border rounded-lg flex items-center justify-between hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="font-semibold">{goal.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {goal.current} / {goal.target}
                      </div>
                      <Badge variant="secondary" className="mt-2">
                        {new Date(goal.completedAt).toLocaleDateString('pl-PL')}
                      </Badge>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => generateCertificate('goal', goal)}
                      className="btn-scale ml-2"
                    >
                      <FilePdf size={16} className="mr-1" />
                      Pobierz
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Brak ukończonych celów. Ustal cele i ukończ je aby otrzymać certyfikaty!
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
