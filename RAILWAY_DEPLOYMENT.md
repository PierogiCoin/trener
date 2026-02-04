# 🚀 Deployment na Railway - StyleSphere

## Przygotowanie projektu

### 1. Upewnij się że projekt jest na GitHubie
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/twoj-username/stylesphere.git
git push -u origin main
```

### 2. Skonfiguruj Supabase (zobacz SUPABASE_SETUP.md)
Wykonaj wszystkie kroki z pliku `SUPABASE_SETUP.md` zanim wdrożysz na Railway.

## Deployment na Railway

### Metoda 1: Deploy z GitHub (ZALECANE)

#### Krok 1: Utwórz konto na Railway
1. Wejdź na https://railway.app
2. Kliknij "Login"
3. Zaloguj się przez GitHub
4. Potwierdź dostęp do repozytoriów

#### Krok 2: Utwórz nowy projekt
1. Kliknij "New Project"
2. Wybierz "Deploy from GitHub repo"
3. Wybierz swoje repozytorium `stylesphere`
4. Railway automatycznie wykryje Vite projekt

#### Krok 3: Dodaj zmienne środowiskowe
1. W Dashboard Railway kliknij na swój serwis
2. Przejdź do zakładki "Variables"
3. Dodaj następujące zmienne:
   ```
   VITE_SUPABASE_URL=https://twoj-projekt.supabase.co
   VITE_SUPABASE_ANON_KEY=twoj-anon-key
   ```
4. Kliknij "Add" dla każdej zmiennej

#### Krok 4: Skonfiguruj build settings (jeśli potrzeba)
Railway powinno automatycznie wykryć:
- **Build Command**: `npm run build`
- **Start Command**: `npm run preview` lub używa statycznego hostingu

Jeśli nie, ustaw ręcznie:
1. Przejdź do "Settings"
2. W sekcji "Build" ustaw:
   - Build Command: `npm run build`
   - Output Directory: `dist`

#### Krok 5: Deploy!
1. Railway automatycznie zbuduje i wdroży aplikację
2. Po zakończeniu otrzymasz URL typu: `https://stylesphere-production-xxxx.up.railway.app`
3. Kliknij w URL aby otworzyć aplikację

### Metoda 2: Deploy z CLI

#### Krok 1: Zainstaluj Railway CLI
```bash
npm install -g @railway/cli
```

#### Krok 2: Zaloguj się
```bash
railway login
```

#### Krok 3: Inicjalizuj projekt
```bash
railway init
```

#### Krok 4: Dodaj zmienne środowiskowe
```bash
railway variables set VITE_SUPABASE_URL=https://twoj-projekt.supabase.co
railway variables set VITE_SUPABASE_ANON_KEY=twoj-anon-key
```

#### Krok 5: Deploy
```bash
railway up
```

## Konfiguracja domeny (opcjonalne)

### Krok 1: Dodaj własną domenę
1. W Railway Dashboard, kliknij "Settings"
2. Przewiń do "Domains"
3. Kliknij "Add Domain"
4. Wprowadź swoją domenę (np. `stylesphere.pl`)

### Krok 2: Skonfiguruj DNS
1. W swoim dostawcy domeny (np. OVH, home.pl)
2. Dodaj rekord CNAME:
   ```
   Type: CNAME
   Name: @ (lub subdomena)
   Value: [podane przez Railway]
   TTL: 3600
   ```
3. Poczekaj na propagację DNS (5-60 minut)

## Monitorowanie i logi

### Zobacz logi aplikacji
```bash
railway logs
```

Lub w Dashboard:
1. Kliknij na swój serwis
2. Przejdź do zakładki "Deployments"
3. Kliknij na najnowszy deployment
4. Zobacz "Build Logs" i "Deploy Logs"

### Metryki
1. Przejdź do zakładki "Metrics"
2. Zobacz:
   - CPU usage
   - Memory usage
   - Network traffic
   - Request count

## Auto-deploy przy push do GitHub

Railway automatycznie wdroży nową wersję gdy:
1. Pushesz do brancha `main`
2. Lub mergujesz Pull Request do `main`

### Konfiguracja brancha do auto-deploy
1. Przejdź do "Settings"
2. W sekcji "Deployment" znajdź "Production Branch"
3. Wybierz branch (domyślnie `main`)

## Skalowanie (opcjonalne)

### Plan Starter (darmowy):
- $5 miesięcznie darmowego użycia
- Wystarczy dla większości małych projektów
- Auto-sleep po braku aktywności

### Plan Developer ($20/miesiąc):
- Więcej zasobów
- Brak auto-sleep
- Dodatkowe funkcje

### Zmiana planu
1. Przejdź do "Settings"
2. Kliknij "Usage"
3. Wybierz plan

## Rollback do poprzedniej wersji

1. Przejdź do "Deployments"
2. Znajdź poprzedni, działający deployment
3. Kliknij menu ⋮ obok deployment
4. Wybierz "Redeploy"

## Usunięcie projektu

1. Przejdź do "Settings"
2. Przewiń na dół do "Danger Zone"
3. Kliknij "Delete Service"
4. Potwierdź usunięcie

## Troubleshooting

### Problem: Build fails
**Rozwiązanie**:
1. Sprawdź logi buildu
2. Upewnij się że `package.json` ma prawidłowe skrypty
3. Sprawdź czy wszystkie dependencje są w `dependencies`, nie `devDependencies`

### Problem: Aplikacja nie startuje
**Rozwiązanie**:
1. Sprawdź czy zmienne środowiskowe są ustawione
2. Sprawdź logi startu
3. Upewnij się że port jest poprawnie skonfigurowany

### Problem: 404 Not Found
**Rozwiązanie**:
1. Dla SPA (Single Page App) dodaj plik `public/_redirects`:
   ```
   /*    /index.html   200
   ```

### Problem: Przekroczono limit czasu buildu
**Rozwiązanie**:
1. Zoptymalizuj rozmiar bundle (usuń nieużywane dependencje)
2. Rozważ Plan Developer dla dłuższego czasu buildu

## Wsparcie

- **Railway Docs**: https://docs.railway.app
- **Railway Discord**: https://discord.gg/railway
- **Railway Status**: https://status.railway.app

## Checklist przed deploymentem

- [ ] Kod jest na GitHubie
- [ ] Supabase jest skonfigurowany
- [ ] Zmienne środowiskowe są ustawione
- [ ] Aplikacja działa lokalnie (`npm run dev`)
- [ ] Build przechodzi lokalnie (`npm run build`)
- [ ] `.env` jest w `.gitignore`
- [ ] README jest zaktualizowany

---

**Gotowe!** Twoja aplikacja StyleSphere powinna teraz działać na Railway! 🎉
