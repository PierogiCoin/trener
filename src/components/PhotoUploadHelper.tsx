import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Info, Image as ImageIcon, Link as LinkIcon, Upload } from '@phosphor-icons/react'

export function PhotoUploadHelper() {
  const sampleUrls = [
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438',
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48',
  ]

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Info size={20} weight="duotone" className="text-primary" />
          Jak dodawać zdjęcia?
        </CardTitle>
        <CardDescription>
          Wskazówki dotyczące dodawania zdjęć do profilu
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <ImageIcon size={18} className="mr-2" />
          <AlertDescription>
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <LinkIcon size={16} />
                  Opcja 1: URL zdjęcia
                </h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Wklej link do zdjęcia z internetu. Możesz użyć zdjęć z:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                  <li>• Unsplash.com - darmowe zdjęcia wysokiej jakości</li>
                  <li>• Twój hosting zdjęć (Google Photos, Dropbox)</li>
                  <li>• Serwisy społecznościowe (Instagram, Facebook)</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <Upload size={16} />
                  Opcja 2: Przykładowe zdjęcia
                </h4>
                <p className="text-sm text-muted-foreground">
                  Wybierz jedno z przykładowych zdjęć dostarczonych przez aplikację
                </p>
              </div>
            </div>
          </AlertDescription>
        </Alert>

        <div className="space-y-2">
          <p className="text-sm font-semibold">Przykładowe linki do zdjęć:</p>
          <div className="space-y-2">
            {sampleUrls.map((url, index) => (
              <div key={index} className="flex items-center gap-2 p-2 bg-muted rounded-lg">
                <Badge variant="outline" className="text-xs">
                  #{index + 1}
                </Badge>
                <code className="text-xs flex-1 truncate">{url}</code>
              </div>
            ))}
          </div>
        </div>

        <Alert className="bg-accent/10 border-accent/20">
          <AlertDescription className="text-sm">
            <strong className="text-accent-foreground">Wskazówka:</strong> Dla najlepszych rezultatów używaj zdjęć o wysokiej rozdzielczości (min. 800x800px dla avatarów, 1200x300px dla zdjęć tła)
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}
