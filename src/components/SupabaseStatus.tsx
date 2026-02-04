import { useState, useEffect } from 'react'
import { getSupabaseStatus, isSupabaseEnabled } from '@/lib/supabase'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Warning, CheckCircle, Database, ArrowsClockwise, Info } from '@phosphor-icons/react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'

export function SupabaseStatus() {
  const [status, setStatus] = useState<'checking' | 'connected' | 'disconnected' | 'not-configured'>('checking')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [url, setUrl] = useState<string | null>(null)
  const [message, setMessage] = useState<string>('')

  const checkConnection = async () => {
    setStatus('checking')
    setErrorMessage(null)

    try {
      const result = await getSupabaseStatus()
      
      if (result.connected) {
        setStatus('connected')
      } else if (result.configured) {
        setStatus('disconnected')
      } else {
        setStatus('not-configured')
      }
      
      setErrorMessage(result.error)
      setUrl(result.url)
      setMessage(result.message)
    } catch (error) {
      setStatus('disconnected')
      setErrorMessage('Błąd podczas sprawdzania połączenia')
    }
  }

  useEffect(() => {
    checkConnection()
  }, [])

  const getStatusBadge = () => {
    switch (status) {
      case 'checking':
        return <Badge variant="secondary" className="gap-2"><ArrowsClockwise size={14} className="animate-spin" /> Sprawdzanie...</Badge>
      case 'connected':
        return <Badge className="gap-2 bg-green-500"><CheckCircle size={14} weight="fill" /> Połączono</Badge>
      case 'disconnected':
        return <Badge variant="destructive" className="gap-2"><Warning size={14} weight="fill" /> Błąd połączenia</Badge>
      case 'not-configured':
        return <Badge variant="outline" className="gap-2"><Database size={14} weight="duotone" /> Tryb lokalny</Badge>
    }
  }

  const isConfigured = isSupabaseEnabled()

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Database size={24} weight="duotone" />
              System przechowywania danych
            </CardTitle>
            <CardDescription>
              {isConfigured ? 'Supabase + Spark KV' : 'Spark KV (lokalnie)'}
            </CardDescription>
          </div>
          {getStatusBadge()}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-medium">Status połączenia:</p>
          <p className="text-sm text-muted-foreground">{message}</p>
        </div>

        {url && (
          <>
            <Separator />
            <div className="space-y-1">
              <p className="text-sm font-medium">URL Supabase:</p>
              <code className="text-xs bg-muted px-2 py-1 rounded block">{url}</code>
            </div>
          </>
        )}

        {status === 'not-configured' && (
          <>
            <Separator />
            <Alert>
              <Info size={18} weight="duotone" />
              <AlertTitle>Aplikacja działa w trybie lokalnym</AlertTitle>
              <AlertDescription className="space-y-3 mt-2">
                <div>
                  <p className="font-medium mb-2">✅ Co działa:</p>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    <li>Wszystkie funkcje aplikacji</li>
                    <li>Dane przechowywane w przeglądarce (spark.kv)</li>
                    <li>Automatyczna synchronizacja między komponentami</li>
                    <li>Dane przetrwają odświeżenie strony</li>
                  </ul>
                </div>
                
                <div className="pt-2">
                  <p className="font-medium mb-2">💡 Chcesz włączyć synchronizację w chmurze?</p>
                  <p className="text-sm">
                    Skonfiguruj Supabase, aby uzyskać:
                  </p>
                  <ul className="list-disc list-inside space-y-1 text-sm mt-1">
                    <li>Synchronizację między urządzeniami</li>
                    <li>Aktualizacje w czasie rzeczywistym</li>
                    <li>Automatyczne backupy</li>
                    <li>Współdzielenie danych</li>
                  </ul>
                </div>

                <div className="pt-2 border-t">
                  <p className="text-sm font-medium mb-1">📚 Instrukcja konfiguracji:</p>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Utwórz projekt na <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">supabase.com</a></li>
                    <li>Wykonaj SQL schema z pliku <code className="bg-muted px-1">supabase-schema.sql</code></li>
                    <li>Skopiuj <code className="bg-muted px-1">.env.example</code> do <code className="bg-muted px-1">.env</code></li>
                    <li>Uzupełnij VITE_SUPABASE_URL i VITE_SUPABASE_ANON_KEY</li>
                    <li>Zrestartuj serwer dev</li>
                  </ol>
                  <p className="text-sm mt-2">
                    📖 Zobacz: <code className="bg-muted px-1 text-xs">QUICK_SUPABASE_SETUP.md</code>
                  </p>
                </div>
              </AlertDescription>
            </Alert>
          </>
        )}

        {status === 'disconnected' && errorMessage && (
          <>
            <Separator />
            <Alert variant="destructive">
              <Warning size={18} weight="fill" />
              <AlertTitle>Błąd połączenia z Supabase</AlertTitle>
              <AlertDescription className="space-y-3 mt-2">
                <p className="font-mono text-xs">{errorMessage}</p>
                
                <div className="pt-2">
                  <p className="font-medium mb-2">🔧 Jak naprawić:</p>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Sprawdź czy URL i klucz w <code className="bg-muted px-1">.env</code> są poprawne</li>
                    <li>Upewnij się, że wykonałeś <code className="bg-muted px-1">supabase-schema.sql</code></li>
                    <li>Sprawdź czy projekt Supabase jest aktywny</li>
                    <li>Zrestartuj serwer dev (Ctrl+C → npm run dev)</li>
                  </ol>
                </div>

                <div className="pt-2 border-t">
                  <p className="text-sm">
                    💡 <strong>Tymczasowo:</strong> Aplikacja używa lokalnego storage (spark.kv) i działa normalnie.
                  </p>
                </div>
              </AlertDescription>
            </Alert>
          </>
        )}

        {status === 'connected' && (
          <>
            <Separator />
            <Alert className="border-green-500 bg-green-50 dark:bg-green-950">
              <CheckCircle size={18} weight="fill" className="text-green-600" />
              <AlertTitle className="text-green-900 dark:text-green-100">✅ Supabase działa!</AlertTitle>
              <AlertDescription className="text-green-800 dark:text-green-200 space-y-2 mt-2">
                <p>Twoje dane są synchronizowane z bazą danych w chmurze.</p>
                
                <div className="pt-2">
                  <p className="font-medium mb-1">Aktywne funkcje:</p>
                  <ul className="list-disc list-inside text-sm space-y-1">
                    <li>✅ Synchronizacja między urządzeniami</li>
                    <li>✅ Real-time updates</li>
                    <li>✅ Automatyczne backupy</li>
                    <li>✅ Współdzielenie danych</li>
                    <li>✅ Praca offline (fallback do spark.kv)</li>
                  </ul>
                </div>
              </AlertDescription>
            </Alert>
          </>
        )}

        <div className="flex gap-2 pt-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={checkConnection}
            disabled={status === 'checking'}
          >
            <ArrowsClockwise size={16} className={status === 'checking' ? 'animate-spin mr-2' : 'mr-2'} />
            Sprawdź ponownie
          </Button>
          
          {status === 'not-configured' && (
            <Button
              variant="default"
              size="sm"
              onClick={() => window.open('/QUICK_SUPABASE_SETUP.md', '_blank')}
            >
              <Database size={16} className="mr-2" />
              Jak włączyć Supabase?
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
