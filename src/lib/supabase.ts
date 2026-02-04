const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

const isSupabaseConfigured = false

console.warn('⚠️ Supabase nie jest skonfigurowany. Aplikacja działa w trybie lokalnym (spark.kv).')
console.warn('📖 Aby włączyć Supabase:')
console.warn('   1. Utwórz projekt na https://supabase.com')
console.warn('   2. Wykonaj SQL schema z pliku supabase-schema.sql')
console.warn('   3. Zainstaluj @supabase/supabase-js: npm install @supabase/supabase-js')
console.warn('   4. Ustaw zmienne środowiskowe VITE_SUPABASE_URL i VITE_SUPABASE_ANON_KEY')
console.warn('   5. Zrestartuj serwer dev')

export const supabase: any = null

export const getSupabaseStatus = async () => {
  if (!isSupabaseConfigured) {
    return {
      connected: false,
      configured: false,
      error: 'Supabase nie jest skonfigurowany. Aplikacja używa spark.kv do przechowywania danych.',
      url: null,
      message: 'Aby włączyć synchronizację w chmurze, skonfiguruj Supabase według instrukcji w SUPABASE_SETUP.md'
    }
  }

  try {
    const { data, error } = await supabase!.from('profiles').select('count').limit(1)
    
    if (error) {
      return {
        connected: false,
        configured: true,
        error: error.message,
        url: supabaseUrl,
        message: 'Błąd połączenia z Supabase. Sprawdź czy schema została wykonana.'
      }
    }

    return {
      connected: true,
      configured: true,
      error: null,
      url: supabaseUrl,
      message: 'Połączono z Supabase. Dane są synchronizowane w czasie rzeczywistym.'
    }
  } catch (error) {
    return {
      connected: false,
      configured: true,
      error: error instanceof Error ? error.message : 'Unknown error',
      url: supabaseUrl,
      message: 'Nie można połączyć się z Supabase. Sprawdź konfigurację.'
    }
  }
}

export const isSupabaseEnabled = () => isSupabaseConfigured