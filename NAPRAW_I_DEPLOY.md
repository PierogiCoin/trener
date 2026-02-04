# 🚀 Instrukcja naprawy błędu npm i deployment na Railway

## ⚡ Szybkie rozwiązanie (wybierz jedno)

### Rozwiązanie 1: Lokalne naprawienie package-lock.json (ZALECANE)

```bash
# Usuń stary lock file
rm package-lock.json

# Wyczyść cache
npm cache clean --force

# Zainstaluj zależności
npm install --legacy-peer-deps

# Sprawdź czy działa
npm run build

# Zatwierdź zmiany
git add package-lock.json .npmrc nixpacks.toml railway.json
git commit -m "fix: naprawiono npm dependencies dla Railway"
git push
```

### Rozwiązanie 2: Bezpośredni deployment bez zmiany lock file

Railway automatycznie użyje zaktualizowanego `railway.json` który:
- Czyści cache npm
- Instaluje z flagą `--legacy-peer-deps`
- Buduje aplikację

Po prostu push'nij zmiany:
```bash
git add .
git commit -m "fix: konfiguracja Railway dla npm"
git push
```

## 📋 Co zostało naprawione

### 1. ✅ Utworzono `.npmrc`
Konfiguracja npm z ustawieniami:
- `legacy-peer-deps=true` - ignoruje konflikty peer dependencies
- `engine-strict=false` - pozwala na elastyczność wersji Node.js
- `save-exact=false` - pozwala na zaktualizowane wersje

### 2. ✅ Utworzono `nixpacks.toml`
Alternatywna konfiguracja build dla Railway:
- Określa Node.js 20
- Wymusza czyszczenie cache
- Używa legacy-peer-deps podczas instalacji

### 3. ✅ Zaktualizowano `railway.json`
Nowa komenda build:
```json
"buildCommand": "npm cache clean --force && npm install --legacy-peer-deps && npm run build"
```

### 4. ✅ Utworzono `FIX_NPM_ERROR.md`
Szczegółowa dokumentacja troubleshooting

## 🔍 Diagnoza problemu

### Główne przyczyny błędu:
1. **Lokalny pakiet @github/spark**: Wersja 0.0.1 (lokalna) vs 0.39.144 (oczekiwana)
2. **Brakujące zależności Octokit**: Lock file nie zawiera wszystkich wymaganych pakietów
3. **npm ci vs npm install**: `npm ci` wymaga perfekcyjnej synchronizacji

### Co się stało:
```
package.json → wymaga @github/spark@0.39.144
package-lock.json → ma @github/spark@0.0.1 (lokalny pakiet)
Railway → używa npm ci → BŁĄD!
```

## 🛠️ Opcje deployment na Railway

### Opcja A: Używając nixpacks.toml (preferowane)
Railway automatycznie wykryje i użyje `nixpacks.toml`:
```toml
[phases.setup]
nixPkgs = ["nodejs_20", "npm-9_x"]

[phases.install]
cmds = [
  "npm cache clean --force",
  "npm install --legacy-peer-deps"
]

[phases.build]
cmds = ["npm run build"]

[start]
cmd = "npm run preview"
```

### Opcja B: Używając railway.json (automatyczne)
Railway użyje zaktualizowanego `railway.json`:
```json
{
  "build": {
    "buildCommand": "npm cache clean --force && npm install --legacy-peer-deps && npm run build"
  }
}
```

### Opcja C: Ustawienia w Railway Dashboard
Jeśli wolisz UI, ustaw w Railway:
1. Idź do Settings → Build
2. Build Command: `npm cache clean --force && npm install --legacy-peer-deps && npm run build`
3. Start Command: `npm run preview`

## 🎯 Integracja z Supabase na Railway

### Krok 1: Dodaj zmienne środowiskowe w Railway

W Railway Dashboard → Variables, dodaj:

```bash
# Supabase Configuration
VITE_SUPABASE_URL=https://twoj-projekt.supabase.co
VITE_SUPABASE_ANON_KEY=twoj-klucz-anon

# Node Environment
NODE_ENV=production
PORT=3000

# NPM Configuration (opcjonalne, ale pomocne)
NPM_CONFIG_LEGACY_PEER_DEPS=true
```

### Krok 2: Skonfiguruj Supabase

1. **Utwórz projekt w Supabase**:
   - Idź na https://supabase.com
   - Utwórz nowy projekt
   - Zapisz URL i Anon Key

2. **Uruchom SQL schema**:
   ```sql
   -- W Supabase Dashboard → SQL Editor, wykonaj:
   -- 1. supabase-schema.sql
   -- 2. supabase-policies.sql
   ```

3. **Włącz Row Level Security**:
   - Tables → wybierz tabele → Enable RLS
   - Dodaj policies z `supabase-policies.sql`

### Krok 3: Deploy na Railway

```bash
# Upewnij się że wszystko jest zatwierdzone
git add .
git commit -m "feat: konfiguracja Railway + Supabase"
git push origin main

# Railway automatycznie zacznie deployment
```

### Krok 4: Sprawdź deployment

W Railway Dashboard monitoruj:
- Build Logs - czy instalacja się udała
- Deploy Logs - czy aplikacja się uruchomiła
- Runtime Logs - czy Supabase działa

## 🔧 Troubleshooting

### Problem: Build nadal nie działa

**Rozwiązanie 1**: Wymuś rebuild
```bash
# W Railway Dashboard → Deployments
# Kliknij "..." → Redeploy
```

**Rozwiązanie 2**: Sprawdź Node.js version
```bash
# Dodaj do railway.json lub ustaw w Settings:
"nixPackages": ["nodejs_20"]
```

### Problem: Supabase connection error

**Sprawdź**:
1. Czy zmienne środowiskowe są ustawione w Railway
2. Czy URL Supabase jest poprawny (bez trailing slash)
3. Czy Anon Key jest kopiowany w całości
4. Czy RLS policies są włączone

**Debug**:
```javascript
// Dodaj do src/lib/supabaseClient.ts
console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL)
console.log('Has Anon Key:', !!import.meta.env.VITE_SUPABASE_ANON_KEY)
```

### Problem: Application not starting

**Sprawdź Start Command**:
```bash
# W Railway Settings → Deploy
# Start Command powinno być:
npm run preview
```

**Sprawdź PORT**:
```javascript
// vite.config.ts powinno mieć:
export default defineConfig({
  server: {
    port: process.env.PORT || 3000,
    host: '0.0.0.0'
  },
  preview: {
    port: process.env.PORT || 3000,
    host: '0.0.0.0'
  }
})
```

## 📊 Weryfikacja po deployment

### 1. Sprawdź czy build się udał
W Railway Logs powinno być:
```
✓ npm install completed
✓ npm run build completed
✓ Application started on port 3000
```

### 2. Sprawdź czy aplikacja działa
Otwórz URL z Railway (np. `your-app.railway.app`)

### 3. Sprawdź Supabase connection
W Console przeglądarki:
```javascript
// Otwórz DevTools → Console
// Sprawdź czy nie ma błędów Supabase
```

### 4. Test funkcjonalności
- [ ] Rejestracja użytkownika
- [ ] Logowanie
- [ ] Tworzenie profilu
- [ ] Wybór sfer
- [ ] Tworzenie postów

## 🎉 Sukces!

Jeśli wszystko działa:
1. ✅ Build na Railway przechodzi bez błędów
2. ✅ Aplikacja się uruchamia
3. ✅ Supabase łączy się poprawnie
4. ✅ Użytkownicy mogą się rejestrować i logować

## 📚 Dodatkowe zasoby

- [Railway Docs](https://docs.railway.app/)
- [Supabase Docs](https://supabase.com/docs)
- [NPM Troubleshooting](https://docs.npmjs.com/common-errors)
- [Vite Production Build](https://vitejs.dev/guide/build.html)

## 🆘 Potrzebujesz pomocy?

1. Sprawdź logi w Railway
2. Sprawdź `FIX_NPM_ERROR.md` dla szczegółów
3. Sprawdź `RAILWAY_DEPLOYMENT.md` dla deployment guide
4. Sprawdź `SUPABASE_SETUP.md` dla Supabase integration

---

**Ostatnia aktualizacja**: Naprawiono npm dependencies i przygotowano do deployment na Railway z Supabase.
