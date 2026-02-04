# Rozwiązanie błędu npm - Package Lock Synchronization

## Problem
Błąd `npm ci` występuje, ponieważ `package-lock.json` nie jest zsynchronizowany z `package.json`. Główne problemy to:
- Nieprawidłowa wersja `@github/spark` (0.0.1 vs 0.39.144)
- Brakujące zależności Octokit

## Rozwiązanie krok po kroku

### Opcja 1: Automatyczne naprawienie (ZALECANE)

Usuń i wygeneruj nowy `package-lock.json`:

```bash
# Usuń stary plik blokady
rm package-lock.json

# Wyczyść cache npm
npm cache clean --force

# Wygeneruj nowy plik blokady
npm install

# Upewnij się, że wszystko działa
npm run dev
```

### Opcja 2: Dla Railway - użyj npm install zamiast npm ci

Jeśli nie możesz zaktualizować `package-lock.json`, zmień komendę build w Railway:

**W pliku `railway.json` lub ustawieniach Railway:**
```json
{
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "npm install && npm run build"
  }
}
```

### Opcja 3: Ignoruj package-lock podczas CI (NIE ZALECANE dla produkcji)

Dodaj do `.npmrc`:
```
package-lock=false
```

## Dlaczego ten błąd występuje?

1. **Lokalne pakiety**: `@github/spark@0.0.1` to lokalny pakiet (`-> ./packages/spark-tools`)
2. **Konflikt wersji**: System próbuje zainstalować wersję 0.39.144, która nie istnieje lokalnie
3. **Brakujące zależności**: Octokit dependencies nie są w lock file

## Rozwiązanie specyficzne dla tego projektu

### Sprawdź package.json
```bash
cat package.json | grep "@github/spark"
```

### Jeśli używasz lokalnego pakietu, upewnij się że:
```json
{
  "dependencies": {
    "@github/spark": "file:./packages/spark-tools"
  }
}
```

### Następnie:
```bash
rm package-lock.json
npm install
git add package-lock.json
git commit -m "fix: synchronize package-lock.json"
git push
```

## Dla Railway Deployment

### 1. Ustaw zmienne środowiskowe w Railway:
```bash
NPM_CONFIG_LEGACY_PEER_DEPS=true
```

### 2. Użyj nixpacks.toml zamiast railway.json:

Utwórz plik `nixpacks.toml`:
```toml
[phases.setup]
nixPkgs = ["nodejs_20", "npm"]

[phases.install]
cmds = ["npm install"]

[phases.build]
cmds = ["npm run build"]

[start]
cmd = "npm run preview"
```

### 3. Lub zmień railway.json:

```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "rm -f package-lock.json && npm install && npm run build"
  },
  "deploy": {
    "startCommand": "npm run preview",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

## Weryfikacja po naprawie

```bash
# Sprawdź czy instalacja działa
npm ci

# Sprawdź czy build działa
npm run build

# Sprawdź czy aplikacja się uruchamia
npm run preview
```

## Troubleshooting

### Jeśli nadal występują błędy:

1. **Sprawdź wersję Node.js**:
```bash
node --version
# Powinno być >= 18.0.0
```

2. **Sprawdź wersję npm**:
```bash
npm --version
# Powinno być >= 9.0.0
```

3. **Wyczyść wszystko i zacznij od nowa**:
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

4. **Sprawdź czy lokalny pakiet istnieje**:
```bash
ls -la packages/spark-tools/
```

## Szybkie rozwiązanie dla Railway (1 komenda)

Dodaj to do ustawień Railway jako Build Command:
```bash
rm -f package-lock.json && npm install --legacy-peer-deps && npm run build
```

## Dla Supabase Integration

Jeśli używasz Supabase, upewnij się że:
```bash
npm install @supabase/supabase-js@latest
```

## Następne kroki

Po naprawieniu błędu npm:
1. ✅ Zatwierdź zmiany do Git
2. ✅ Push do Railway
3. ✅ Monitoruj logi deployment
4. ✅ Sprawdź czy aplikacja działa

## Dodatkowe zasoby

- [Railway Docs - Node.js](https://docs.railway.app/guides/nodejs)
- [npm ci vs npm install](https://docs.npmjs.com/cli/v9/commands/npm-ci)
- [Troubleshooting npm](https://docs.npmjs.com/common-errors)
