# ⚡ Quick Reference Card

## 🧪 Pre-Deployment Testing

### One Command Test (Recommended)
```bash
./test-deployment.sh
```

### Manual Testing
```bash
npm run test:build      # Install + Build
npm run test:preview    # Build + Preview
```

---

## 🚀 Deployment Commands

### Git Workflow
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Railway Auto-Deploy
Push triggers automatic deployment with:
- Build: `npm install && npm run build`
- Start: `npm run preview`

---

## 🔧 Development Commands

```bash
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Lint code
npm run kill         # Kill port 5000 process
```

---

## 📊 What Got Fixed

1. ✅ package.json build script
2. ✅ package-lock.json sync
3. ✅ Railway config optimization
4. ✅ Test scripts added

---

## 🎯 Success Checklist

- [x] npm install works
- [ ] npm run build works
- [ ] npm run preview works
- [ ] App loads locally
- [ ] Ready to deploy!

---

## 📖 Full Docs

- `DEPLOYMENT_SUMMARY.md` - Complete overview
- `TEST_README.md` - Testing guide
- `DEPLOYMENT_READY.md` - Deployment steps

---

**Status:** ✅ READY FOR TESTING
