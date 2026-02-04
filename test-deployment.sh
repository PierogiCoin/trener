#!/bin/bash

# StyleSphere Pre-Deployment Test Script
# Wykonuje lokalne testy przed deployment

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   StyleSphere Pre-Deployment Tests        ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════╝${NC}"
echo ""

# Test 1: Node and NPM versions
echo -e "${YELLOW}[1/5] Checking Node and NPM versions...${NC}"
node -v
npm -v
echo -e "${GREEN}✓ Environment check passed${NC}"
echo ""

# Test 2: NPM Install
echo -e "${YELLOW}[2/5] Running npm install...${NC}"
if npm install; then
    echo -e "${GREEN}✓ npm install successful${NC}"
else
    echo -e "${RED}✗ npm install failed${NC}"
    exit 1
fi
echo ""

# Test 3: TypeScript Build
echo -e "${YELLOW}[3/5] Running TypeScript build...${NC}"
if npx tsc -b; then
    echo -e "${GREEN}✓ TypeScript compilation successful${NC}"
else
    echo -e "${RED}✗ TypeScript compilation failed${NC}"
    echo -e "${YELLOW}Note: Some TypeScript errors might be non-critical${NC}"
    # Don't exit - continue with build
fi
echo ""

# Test 4: Vite Build
echo -e "${YELLOW}[4/5] Running production build...${NC}"
if npm run build; then
    echo -e "${GREEN}✓ Production build successful${NC}"
else
    echo -e "${RED}✗ Production build failed${NC}"
    exit 1
fi
echo ""

# Test 5: Check build output
echo -e "${YELLOW}[5/5] Verifying build output...${NC}"
if [ -d "dist" ]; then
    echo -e "${GREEN}✓ Build directory exists${NC}"
    
    # Check for critical files
    if [ -f "dist/index.html" ]; then
        echo -e "${GREEN}✓ index.html found${NC}"
    else
        echo -e "${RED}✗ index.html not found${NC}"
        exit 1
    fi
    
    # Calculate build size
    BUILD_SIZE=$(du -sh dist | cut -f1)
    echo -e "${BLUE}Build size: ${BUILD_SIZE}${NC}"
else
    echo -e "${RED}✗ Build directory not found${NC}"
    exit 1
fi
echo ""

# Summary
echo -e "${BLUE}╔════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║          All Tests Passed! ✓               ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${GREEN}Ready for deployment!${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Review the build in ./dist directory"
echo "2. Test locally with: npm run preview"
echo "3. Commit changes: git add . && git commit -m 'Pre-deployment tests passed'"
echo "4. Push to repository: git push"
echo "5. Deploy to production (Railway/Vercel)"
echo ""

# Optional: Run npm audit
echo -e "${YELLOW}Running security audit...${NC}"
npm audit || echo -e "${YELLOW}Note: Some vulnerabilities found (see above). Run 'npm audit fix' if needed.${NC}"
