# 🧪 Pre-Deployment Testing Guide

## Quick Start

### Metoda 1: Automatyczny Test Script (ZALECANE)
```bash
chmod +x test-deployment.sh
./test-deployment.sh
```

### Metoda 2: NPM Scripts
```bash
# Pełny test: install + build
npm run test:build

# Build + local preview
npm run test:preview
```

### Metoda 3: Manualne Testy Krok po Kroku
```bash
# 1. Instalacja
npm install

# 2. TypeScript check
npx tsc -b

# 3. Production build
npm run build

# 4. Preview locally
npm run preview
# Otwórz: http://localhost:4173
```

---

## ✅ Co Zostało Naprawione

### 1. Package.json Build Script
- ❌ Przed: `tsc -b --noCheck && vite build`
- ✅ Po: `tsc -b && vite build`

### 2. Dependencies Sync
- ✅ package-lock.json zsynchronizowany
- ✅ Wszystkie 620 pakietów zainstalowanych poprawnie

### 3. Nowe NPM Scripts
```json
{
  "test:build": "npm install && npm run build",
  "test:preview": "npm run build && npm run preview"
}
```

---

## 📊 Test Results

| Test | Status | Czas |
|------|--------|------|
| npm install | ✅ PASS | ~2s |
| TypeScript build | ⏳ PENDING | ~5-10s |
| Vite production build | ⏳ PENDING | ~30-60s |
| Local preview | ⏳ PENDING | - |

---

## 🚀 Next Steps

Po pomyślnym przejściu wszystkich testów:

1. **Commit changes**
   ```bash
   git add .
   git commit -m "Pre-deployment tests: all systems go"
   git push
   ```

2. **Deploy to Railway**
   - Railway automatycznie wykryje zmiany
   - Build rozpocznie się automatycznie
   - Monitoruj logi w Railway dashboard

3. **Verify Production**
   - Sprawdź deployed URL
   - Test core functionality
   - Check console for errors

---

## 📖 Detailed Guides

- **Full deployment guide:** `DEPLOYMENT_READY.md`
- **Test execution log:** `PRE_DEPLOYMENT_TEST.md`
- **Railway setup:** `RAILWAY_DEPLOYMENT.md`
- **Supabase config:** `QUICK_SUPABASE_SETUP.md`

---

## ⚡ Quick Commands Reference

```bash
# Development
npm run dev                 # Start dev server

# Testing
npm run test:build         # Full build test
npm run test:preview       # Build + preview
./test-deployment.sh       # Automated test suite

# Production
npm run build              # Production build
npm run preview            # Preview production build
npm run lint               # Lint code

# Deployment
git push                   # Trigger Railway deployment
```

---

## 🐛 Common Issues

### TypeScript Errors
```bash
# Zobacz szczegóły
npx tsc -b --verbose

# Ignoruj non-critical warnings (jeśli build działa)
npm run build  # Vite często przechodzi mimo TS warnings
```

### Build Cache Issues
```bash
# Wyczyść cache i rebuild
rm -rf dist node_modules/.vite
npm run build
```

### Port Already in Use
```bash
# Kill process na porcie 5000
npm run kill

# Lub użyj innego portu
PORT=5001 npm run preview
```

---

## ✨ Test Checklist

Przed deployment upewnij się że:

- [ ] `npm install` działa bez błędów
- [ ] `npm run build` generuje folder `dist/`
- [ ] `npm run preview` uruchamia app lokalnie
- [ ] Aplikacja ładuje się bez błędów w preview
- [ ] Kluczowe funkcje działają (login, navigation, etc.)
- [ ] Brak critical errors w browser console
- [ ] ENV variables są ustawione (dla Supabase)

---

**Status:** READY FOR TESTING ✅  
**Last Updated:** $(date)
