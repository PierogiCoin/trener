import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { 
  Heart, 
  Watch,
  ChartLine,
  CheckCircle,
  Link as LinkIcon,
  X
} from '@phosphor-icons/react'
import { useKV } from '@github/spark/hooks'
import { toast } from 'sonner'

interface IntegrationStatus {
  strava: boolean
  garmin: boolean
  appleHealth: boolean
  googleFit: boolean
}

interface SyncedActivity {
  id: string
  source: 'strava' | 'garmin' | 'appleHealth' | 'googleFit'
  type: string
  distance?: number
  duration: number
  calories?: number
  date: string
}

export function HealthIntegrations() {
  const [integrations, setIntegrations] = useKV<IntegrationStatus>('health-integrations', {
    strava: false,
    garmin: false,
    appleHealth: false,
    googleFit: false
  })

  const [syncedActivities, setSyncedActivities] = useKV<SyncedActivity[]>('synced-activities', [])
  const [autoSync, setAutoSync] = useKV<boolean>('auto-sync-health', false)

  const connectIntegration = async (service: keyof IntegrationStatus) => {
    toast.loading(`Łączenie z ${service}...`)
    
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIntegrations((current) => ({
      ...current!,
      [service]: true
    }))
    
    toast.success(`Połączono z ${service}!`, {
      description: 'Twoje aktywności będą synchronizowane automatycznie'
    })

    const mockActivity: SyncedActivity = {
      id: `activity-${Date.now()}`,
      source: service as any,
      type: 'Bieganie',
      distance: 5.2,
      duration: 32,
      calories: 450,
      date: new Date().toISOString()
    }
    
    setSyncedActivities((current) => [...(current || []), mockActivity])
  }

  const disconnectIntegration = (service: keyof IntegrationStatus) => {
    setIntegrations((current) => ({
      ...current!,
      [service]: false
    }))
    
    toast.info(`Rozłączono z ${service}`)
  }

  const integrationsList = [
    {
      id: 'strava',
      name: 'Strava',
      description: 'Synchronizuj biegi, przejażdżki i inne aktywności',
      icon: '🏃',
      color: 'oklch(0.62 0.24 25)'
    },
    {
      id: 'garmin',
      name: 'Garmin Connect',
      description: 'Importuj treningi z urządzeń Garmin',
      icon: '⌚',
      color: 'oklch(0.55 0.22 290)'
    },
    {
      id: 'appleHealth',
      name: 'Apple Health',
      description: 'Dane zdrowotne z iPhone i Apple Watch',
      icon: '🍎',
      color: 'oklch(0.60 0.15 200)'
    },
    {
      id: 'googleFit',
      name: 'Google Fit',
      description: 'Aktywność z urządzeń Android',
      icon: '📱',
      color: 'oklch(0.70 0.20 50)'
    }
  ]

  const connectedCount = Object.values(integrations || {}).filter(Boolean).length

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Heart size={24} weight="duotone" className="text-primary" />
                Integracje zdrowotne
              </CardTitle>
              <CardDescription>
                Połącz aplikacje fitness i śledź wszystkie aktywności w jednym miejscu
              </CardDescription>
            </div>
            {connectedCount > 0 && (
              <Badge variant="default" className="gap-1">
                <CheckCircle size={14} />
                {connectedCount} połączone
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div>
              <Label htmlFor="auto-sync" className="text-base font-semibold">
                Automatyczna synchronizacja
              </Label>
              <p className="text-sm text-muted-foreground">
                Synchronizuj aktywności co godzinę
              </p>
            </div>
            <Switch
              id="auto-sync"
              checked={autoSync}
              onCheckedChange={setAutoSync}
            />
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="font-semibold">Dostępne integracje</h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              {integrationsList.map(integration => {
                const isConnected = integrations?.[integration.id as keyof IntegrationStatus]
                
                return (
                  <Card key={integration.id} className={isConnected ? 'ring-2 ring-primary' : ''}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-2xl">{integration.icon}</span>
                            <h3 className="font-semibold">{integration.name}</h3>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {integration.description}
                          </p>
                        </div>
                        {isConnected && (
                          <Badge variant="default" className="gap-1">
                            <CheckCircle size={12} />
                            Połączone
                          </Badge>
                        )}
                      </div>
                      
                      {isConnected ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => disconnectIntegration(integration.id as keyof IntegrationStatus)}
                          className="w-full btn-scale"
                        >
                          <X size={16} className="mr-2" />
                          Rozłącz
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => connectIntegration(integration.id as keyof IntegrationStatus)}
                          className="w-full btn-scale"
                          style={{ backgroundColor: integration.color }}
                        >
                          <LinkIcon size={16} className="mr-2" />
                          Połącz
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {syncedActivities && syncedActivities.length > 0 && (
            <>
              <Separator />
              
              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <ChartLine size={20} weight="duotone" />
                  Zsynchronizowane aktywności ({syncedActivities.length})
                </h3>
                
                <div className="space-y-2">
                  {syncedActivities.slice(0, 5).map(activity => (
                    <div
                      key={activity.id}
                      className="p-3 border rounded-lg flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Watch size={20} weight="duotone" className="text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold">{activity.type}</div>
                          <div className="text-xs text-muted-foreground flex items-center gap-2">
                            {activity.distance && <span>{activity.distance}km</span>}
                            {activity.duration && <span>• {activity.duration}min</span>}
                            {activity.calories && <span>• {activity.calories}kcal</span>}
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline">
                        {activity.source}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {connectedCount === 0 && (
            <div className="text-center py-8 space-y-4">
              <Heart size={48} weight="duotone" className="mx-auto text-muted-foreground" />
              <div>
                <h3 className="font-semibold mb-2">Połącz swoje aplikacje</h3>
                <p className="text-sm text-muted-foreground">
                  Połącz aplikacje fitness aby automatycznie importować aktywności
                </p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-primary/10 to-secondary/10">
        <CardHeader>
          <CardTitle className="text-base">Dlaczego warto łączyć aplikacje?</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <CheckCircle size={16} weight="fill" className="text-primary mt-0.5" />
              <span>Automatyczne śledzenie wszystkich aktywności w jednym miejscu</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={16} weight="fill" className="text-primary mt-0.5" />
              <span>Precyzyjne statystyki dystansu, czasu i spalonych kalorii</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={16} weight="fill" className="text-primary mt-0.5" />
              <span>Dodatkowe punkty i odznaki za aktywność</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle size={16} weight="fill" className="text-primary mt-0.5" />
              <span>Udostępnianie osiągnięć społeczności</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
