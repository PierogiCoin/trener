import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { 
  DownloadSimple, 
  FileText, 
  FileCsv,
  FileCode,
  CheckCircle,
  Database
} from '@phosphor-icons/react'
import { toast } from 'sonner'

interface DataExportProps {
  userProfile: any
  posts: any[]
  events: any[]
  goals: any[]
  achievements: any[]
  trainingSessions: any[]
  stats: any
}

export function DataExport({ 
  userProfile, 
  posts, 
  events, 
  goals, 
  achievements,
  trainingSessions,
  stats 
}: DataExportProps) {
  const [selectedData, setSelectedData] = useState({
    profile: true,
    posts: true,
    events: true,
    goals: true,
    achievements: true,
    trainings: true,
    stats: true
  })

  const [format, setFormat] = useState<'json' | 'csv'>('json')

  const exportAsJSON = () => {
    const data: any = {}

    if (selectedData.profile) data.profile = userProfile
    if (selectedData.posts) data.posts = posts
    if (selectedData.events) data.events = events
    if (selectedData.goals) data.goals = goals
    if (selectedData.achievements) data.achievements = achievements
    if (selectedData.trainings) data.trainingSessions = trainingSessions
    if (selectedData.stats) data.statistics = stats

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `stylesphere-export-${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)

    toast.success('Dane wyeksportowane!', {
      description: 'Plik JSON został pobrany'
    })
  }

  const convertToCSV = (data: any[], headers: string[]): string => {
    const rows = data.map(item => 
      headers.map(header => {
        const value = item[header]
        if (typeof value === 'object') return JSON.stringify(value)
        return value
      }).join(',')
    )
    return [headers.join(','), ...rows].join('\n')
  }

  const exportAsCSV = () => {
    const zip: any = {}

    if (selectedData.posts && posts.length > 0) {
      const headers = ['id', 'authorName', 'content', 'timestamp', 'sphereId']
      zip['posts.csv'] = convertToCSV(posts, headers)
    }

    if (selectedData.events && events.length > 0) {
      const headers = ['id', 'title', 'location', 'date', 'time', 'attendees', 'maxAttendees']
      zip['events.csv'] = convertToCSV(events, headers)
    }

    if (selectedData.goals && goals.length > 0) {
      const headers = ['id', 'title', 'category', 'current', 'target', 'deadline']
      zip['goals.csv'] = convertToCSV(goals, headers)
    }

    if (selectedData.trainings && trainingSessions.length > 0) {
      const headers = ['id', 'title', 'date', 'duration', 'rating']
      zip['trainings.csv'] = convertToCSV(trainingSessions, headers)
    }

    Object.keys(zip).forEach(filename => {
      const blob = new Blob([zip[filename]], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `stylesphere-${filename}`
      link.click()
      URL.revokeObjectURL(url)
    })

    toast.success('Dane wyeksportowane!', {
      description: `Pobrano ${Object.keys(zip).length} plików CSV`
    })
  }

  const handleExport = () => {
    if (format === 'json') {
      exportAsJSON()
    } else {
      exportAsCSV()
    }
  }

  const selectedCount = Object.values(selectedData).filter(Boolean).length
  const totalSize = JSON.stringify({
    profile: selectedData.profile ? userProfile : null,
    posts: selectedData.posts ? posts : null,
    events: selectedData.events ? events : null,
    goals: selectedData.goals ? goals : null,
    achievements: selectedData.achievements ? achievements : null,
    trainings: selectedData.trainings ? trainingSessions : null,
    stats: selectedData.stats ? stats : null
  }).length

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database size={24} weight="duotone" className="text-primary" />
          Eksport danych
        </CardTitle>
        <CardDescription>
          Pobierz swoje dane w formacie JSON lub CSV
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h3 className="font-semibold">Wybierz dane do eksportu</h3>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="profile"
                checked={selectedData.profile}
                onCheckedChange={(checked) =>
                  setSelectedData({ ...selectedData, profile: !!checked })
                }
              />
              <Label htmlFor="profile" className="cursor-pointer">
                Profil użytkownika
                <span className="text-xs text-muted-foreground ml-2">
                  (imię, lokalizacja, sfery, odznaki)
                </span>
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="posts"
                checked={selectedData.posts}
                onCheckedChange={(checked) =>
                  setSelectedData({ ...selectedData, posts: !!checked })
                }
              />
              <Label htmlFor="posts" className="cursor-pointer">
                Posty
                <span className="text-xs text-muted-foreground ml-2">
                  ({posts.length} postów)
                </span>
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="events"
                checked={selectedData.events}
                onCheckedChange={(checked) =>
                  setSelectedData({ ...selectedData, events: !!checked })
                }
              />
              <Label htmlFor="events" className="cursor-pointer">
                Wydarzenia
                <span className="text-xs text-muted-foreground ml-2">
                  ({events.length} wydarzeń)
                </span>
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="goals"
                checked={selectedData.goals}
                onCheckedChange={(checked) =>
                  setSelectedData({ ...selectedData, goals: !!checked })
                }
              />
              <Label htmlFor="goals" className="cursor-pointer">
                Cele osobiste
                <span className="text-xs text-muted-foreground ml-2">
                  ({goals.length} celów)
                </span>
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="achievements"
                checked={selectedData.achievements}
                onCheckedChange={(checked) =>
                  setSelectedData({ ...selectedData, achievements: !!checked })
                }
              />
              <Label htmlFor="achievements" className="cursor-pointer">
                Osiągnięcia
                <span className="text-xs text-muted-foreground ml-2">
                  ({achievements.filter(a => a.unlockedAt).length} odblokowanych)
                </span>
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="trainings"
                checked={selectedData.trainings}
                onCheckedChange={(checked) =>
                  setSelectedData({ ...selectedData, trainings: !!checked })
                }
              />
              <Label htmlFor="trainings" className="cursor-pointer">
                Historia treningów
                <span className="text-xs text-muted-foreground ml-2">
                  ({trainingSessions.length} sesji)
                </span>
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="stats"
                checked={selectedData.stats}
                onCheckedChange={(checked) =>
                  setSelectedData({ ...selectedData, stats: !!checked })
                }
              />
              <Label htmlFor="stats" className="cursor-pointer">
                Statystyki
                <span className="text-xs text-muted-foreground ml-2">
                  (punkty, seria, energia)
                </span>
              </Label>
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-4">
          <h3 className="font-semibold">Format eksportu</h3>
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setFormat('json')}
              className={`p-4 border rounded-lg transition-all ${
                format === 'json'
                  ? 'border-primary bg-primary/10 ring-2 ring-primary'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <FileCode size={32} weight="duotone" className="mx-auto mb-2 text-primary" />
              <div className="font-semibold">JSON</div>
              <div className="text-xs text-muted-foreground">
                Kompletne dane w jednym pliku
              </div>
            </button>

            <button
              onClick={() => setFormat('csv')}
              className={`p-4 border rounded-lg transition-all ${
                format === 'csv'
                  ? 'border-primary bg-primary/10 ring-2 ring-primary'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <FileCsv size={32} weight="duotone" className="mx-auto mb-2 text-secondary" />
              <div className="font-semibold">CSV</div>
              <div className="text-xs text-muted-foreground">
                Oddzielne pliki dla Excel
              </div>
            </button>
          </div>
        </div>

        <Separator />

        <div className="bg-muted/50 p-4 rounded-lg space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Wybrane kategorie:</span>
            <span className="font-semibold">{selectedCount} z 7</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Przybliżony rozmiar:</span>
            <span className="font-semibold">{(totalSize / 1024).toFixed(2)} KB</span>
          </div>
        </div>

        <Button
          onClick={handleExport}
          disabled={selectedCount === 0}
          className="w-full btn-scale ripple"
          size="lg"
        >
          <DownloadSimple size={20} className="mr-2" />
          Eksportuj dane ({format.toUpperCase()})
        </Button>

        <div className="text-xs text-muted-foreground text-center">
          <p>Twoje dane są Twoje. Możesz je wyeksportować w dowolnym momencie.</p>
          <p className="mt-1">Pliki zawierają wszystkie wybrane informacje w czytelnym formacie.</p>
        </div>
      </CardContent>
    </Card>
  )
}
