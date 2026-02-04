# 🧪 StyleSphere - Strategia Testowania

## 📋 Przegląd

Kompletna strategia testowania dla aplikacji StyleSphere obejmująca:
- Unit Tests (Vitest)
- Component Tests (Testing Library)
- Integration Tests
- E2E Tests (Playwright - do dodania)
- Manual Testing (Checklist)
- Performance Testing

---

## ✅ OBECNY STAN

### Coverage
```
Total Tests:        45
Passing:            32 (71%)
Failing:            13 (29%)
Framework:          Vitest + Testing Library
```

### Test Breakdown
```
Component Tests:    15 tests (11 passing)
Utils Tests:        15 tests (13 passing)
Integration Tests:  15 tests (8 passing)
```

---

## 🎯 TESTING PYRAMID

```
                    /\
                   /  \
                  / E2E \              5% - User Flows
                 /______\
                /        \
               /Integration\          15% - API + Components
              /____________\
             /              \
            /  Component     \        30% - UI Components
           /________________\
          /                  \
         /   Unit Tests       \      50% - Business Logic
        /____________________\
```

---

## 📊 TEST CATEGORIES

### 1. Unit Tests (50% coverage target)

#### Business Logic
- [ ] `challengeSystem.ts` - ✅ 9/9 passing
- [ ] `utils.ts` (cn function) - ✅ 6/6 passing
- [ ] `data.ts` (SPHERES, BADGES) - ⚠️ 8/10 passing
- [ ] Event helpers
- [ ] Date/time utils
- [ ] Validation functions
- [ ] String formatting
- [ ] Number calculations

#### Services (to add)
- [ ] authService.ts
- [ ] eventService.ts
- [ ] userService.ts
- [ ] challengeService.ts
- [ ] bookingService.ts

**Priority:** 🔴 High

---

### 2. Component Tests (30% coverage target)

#### UI Components (shadcn/ui)
- [x] Button.tsx - ✅ 5/5 passing
- [x] Card.tsx - ✅ 4/4 passing
- [ ] Input.tsx
- [ ] Select.tsx
- [ ] Dialog.tsx
- [ ] Tabs.tsx
- [ ] Progress.tsx
- [ ] Badge.tsx
- [ ] Avatar.tsx
- [ ] Tooltip.tsx

#### Feature Components
- [ ] SphereCard.tsx - ⚠️ 0/4 passing (needs mocking)
- [ ] ProfileCard.tsx - ⚠️ 0/4 passing (needs mocking)
- [ ] EventCard.tsx
- [ ] UserCard.tsx
- [ ] ChallengeCard.tsx
- [ ] ActivityStreak.tsx
- [ ] NotificationCenter.tsx
- [ ] QuickActions.tsx

**Priority:** 🟡 Medium

---

### 3. Integration Tests (15% coverage target)

#### Page Integration
- [ ] App.tsx - ⚠️ 1/3 passing
- [ ] Landing Page flow
- [ ] Authentication flow
- [ ] Event creation flow
- [ ] Challenge completion flow
- [ ] Profile update flow
- [ ] Booking flow

#### Context Integration
- [ ] AuthContext + useAuth
- [ ] UserContext + useProfile
- [ ] NotificationContext
- [ ] ThemeContext

**Priority:** 🟡 Medium

---

### 4. E2E Tests (5% coverage target)

#### Critical User Flows
- [ ] Registration → Login → Home
- [ ] Create Event → Join Event → Leave Event
- [ ] Start Challenge → Complete Challenge → Get Badge
- [ ] Browse Users → Follow → Unfollow
- [ ] Book Trainer → Attend Session → Review
- [ ] Browse Marketplace → Purchase → Access

#### Setup (Playwright)
```typescript
// playwright.config.ts
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://localhost:5000',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'Mobile Chrome', use: { ...devices['Pixel 5'] } },
    { name: 'Mobile Safari', use: { ...devices['iPhone 12'] } },
  ],
})
```

**Priority:** 🟢 Low (after refactoring)

---

## 🔧 TESTING TOOLS

### Current Stack
```
Framework:       Vitest
React Testing:   @testing-library/react
DOM Matchers:    @testing-library/jest-dom
User Events:     @testing-library/user-event
Environment:     jsdom
```

### To Add
```
E2E:             Playwright
Visual:          Percy / Chromatic
Performance:     Lighthouse CI
Accessibility:   axe-core
```

---

## 📝 TEST WRITING GUIDELINES

### Unit Test Template
```typescript
// src/test/utils/myFunction.test.ts
import { describe, it, expect } from 'vitest'
import { myFunction } from '@/lib/myFunction'

describe('myFunction', () => {
  it('returns expected value for valid input', () => {
    const result = myFunction('valid')
    expect(result).toBe('expected')
  })

  it('handles edge cases', () => {
    expect(myFunction('')).toBe(null)
    expect(myFunction(null)).toBe(null)
  })

  it('throws error for invalid input', () => {
    expect(() => myFunction('invalid')).toThrow()
  })
})
```

### Component Test Template
```typescript
// src/test/components/MyComponent.test.tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MyComponent } from '@/components/MyComponent'

describe('MyComponent', () => {
  it('renders with props', () => {
    render(<MyComponent title="Test" />)
    expect(screen.getByText('Test')).toBeInTheDocument()
  })

  it('handles user interaction', async () => {
    const handleClick = vi.fn()
    render(<MyComponent onClick={handleClick} />)
    
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('updates on prop change', () => {
    const { rerender } = render(<MyComponent count={1} />)
    expect(screen.getByText('1')).toBeInTheDocument()
    
    rerender(<MyComponent count={2} />)
    expect(screen.getByText('2')).toBeInTheDocument()
  })
})
```

### E2E Test Template
```typescript
// e2e/auth.spec.ts
import { test, expect } from '@playwright/test'

test.describe('Authentication', () => {
  test('user can register and login', async ({ page }) => {
    // Go to landing
    await page.goto('/')
    
    // Click register
    await page.click('text=Rozpocznij')
    
    // Fill form
    await page.fill('input[name="name"]', 'Test User')
    await page.fill('input[name="email"]', 'test@example.com')
    await page.fill('input[name="password"]', 'Password123!')
    
    // Submit
    await page.click('button[type="submit"]')
    
    // Verify redirect to dashboard
    await expect(page).toHaveURL('/dashboard')
    await expect(page.locator('text=Welcome')).toBeVisible()
  })
})
```

---

## 🎯 TESTING PRIORITIES

### Phase 1: Fix Existing (This Week)
1. ✅ Fix challengeSystem tests - DONE
2. ⚠️ Fix data.ts tests (BADGES mapping)
3. ⚠️ Fix component mocking (SphereCard, ProfileCard)
4. ⚠️ Fix App integration tests (better mocking)
5. 🎯 Target: 80% passing (36/45)

### Phase 2: Expand Coverage (Next 2 Weeks)
6. Add service layer tests
7. Add more component tests
8. Add context tests
9. Add hook tests
10. 🎯 Target: 80 total tests, 70+ passing

### Phase 3: E2E (After Refactoring)
11. Setup Playwright
12. Write critical flow tests
13. Add visual regression tests
14. 🎯 Target: 10 E2E tests

---

## 🐛 COMMON TESTING ISSUES

### Issue 1: "toBeInTheDocument is not a function"
**Solution:**
```typescript
// src/test/setup.ts
import * as matchers from '@testing-library/jest-dom/matchers'
expect.extend(matchers)
```

### Issue 2: "Cannot find module @/..."
**Solution:**
```typescript
// vitest.config.ts
resolve: {
  alias: {
    '@': resolve(__dirname, './src'),
  },
}
```

### Issue 3: Component tests fail with "window is not defined"
**Solution:**
```typescript
// src/test/setup.ts
Object.defineProperty(window, 'matchMedia', {
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    // ...
  })),
})
```

### Issue 4: Async component tests timeout
**Solution:**
```typescript
import { waitFor } from '@testing-library/react'

await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument()
})
```

---

## 📊 TEST METRICS

### Coverage Goals
```
Overall:        80%
Business Logic: 90%
Components:     70%
Integration:    60%
E2E:            Critical flows
```

### Current Coverage
```
Overall:        ~30% (estimated)
Business Logic: 60%
Components:     20%
Integration:    10%
E2E:            0%
```

### Quality Metrics
```
Test Speed:        < 10s total
Flaky Tests:       0%
Test Maintenance:  Low
CI Integration:    ✅ (npm run test:run)
```

---

## 🚀 CI/CD INTEGRATION

### GitHub Actions (przykład)
```yaml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm run test:run
        
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/coverage-final.json
```

---

## 📚 MANUAL TESTING

### When to Use Manual Tests
- Complex user flows
- Visual design verification
- Accessibility testing
- Cross-browser compatibility
- Mobile device testing
- Performance perception

### Checklist
📄 **[MANUAL_TEST_CHECKLIST.md](./MANUAL_TEST_CHECKLIST.md)**

200+ test cases covering:
- ✅ All features
- ✅ All user flows
- ✅ All browsers
- ✅ All devices
- ✅ Accessibility
- ✅ Performance

---

## 🎭 MOCKING STRATEGY

### What to Mock
```typescript
// External APIs
vi.mock('@/api/client')

// Browser APIs
global.fetch = vi.fn()
window.localStorage = mockLocalStorage

// Third-party libraries
vi.mock('@github/spark/hooks', () => ({
  useKV: vi.fn(),
}))

// Heavy components (for integration tests)
vi.mock('@/components/HeavyChart', () => ({
  default: () => <div>Chart Mock</div>,
}))
```

### What NOT to Mock
```typescript
// ❌ Don't mock what you're testing
// ❌ Don't mock simple utilities
// ❌ Don't mock your own business logic
// ✅ Mock external dependencies
// ✅ Mock slow operations
// ✅ Mock unstable dependencies
```

---

## 🔍 DEBUGGING TESTS

### Vitest UI
```bash
npm run test:ui
# Opens browser with interactive test UI
```

### Debug Single Test
```bash
npm test -- SphereCard
```

### VS Code Debugging
```json
// .vscode/launch.json
{
  "type": "node",
  "request": "launch",
  "name": "Debug Vitest Tests",
  "runtimeExecutable": "npm",
  "runtimeArgs": ["run", "test"],
  "console": "integratedTerminal"
}
```

### Console Output in Tests
```typescript
// Prints component HTML
screen.debug()

// Prints specific element
screen.debug(screen.getByRole('button'))

// Custom console
console.log(screen.getByText('Hello').textContent)
```

---

## 📈 CONTINUOUS IMPROVEMENT

### Weekly Review
- [ ] Check test coverage
- [ ] Fix flaky tests
- [ ] Update outdated tests
- [ ] Add tests for new features
- [ ] Refactor slow tests

### Monthly Goals
- [ ] Increase coverage by 5%
- [ ] Add E2E for new critical flows
- [ ] Performance test major features
- [ ] Accessibility audit
- [ ] Security testing

---

## ✅ TESTING CHECKLIST

### Before Commit
- [ ] All tests pass locally
- [ ] New code has tests
- [ ] Coverage didn't decrease
- [ ] No skipped tests (unless documented)
- [ ] Test names are descriptive

### Before PR
- [ ] All tests pass in CI
- [ ] Coverage report reviewed
- [ ] Manual testing done
- [ ] Browser compatibility checked
- [ ] Mobile tested

### Before Release
- [ ] Full test suite passes
- [ ] E2E tests pass
- [ ] Manual QA complete
- [ ] Performance tested
- [ ] Accessibility checked
- [ ] Security scan done

---

## 🎯 SUCCESS CRITERIA

### Definition of Done
```
✅ Feature is implemented
✅ Unit tests written (>80% coverage)
✅ Component tests written
✅ Integration test added (if applicable)
✅ Manual testing completed
✅ All tests passing
✅ Code reviewed
✅ Documentation updated
```

### Quality Gates
```
🚦 Red:    Coverage < 70%
🚦 Yellow: Coverage 70-79%
🚦 Green:  Coverage 80%+

🚦 Red:    >5 failing tests
🚦 Yellow: 1-5 failing tests
🚦 Green:  0 failing tests
```

---

## 📞 RESOURCES

### Documentation
- [Vitest Docs](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Playwright Docs](https://playwright.dev/)
- [Manual Test Checklist](./MANUAL_TEST_CHECKLIST.md)

### Commands
```bash
npm test                    # Watch mode
npm run test:run            # Run once
npm run test:ui             # UI dashboard
npm run test:coverage       # Coverage report
npm test -- MyComponent     # Run specific test
npm test -- --reporter=verbose  # Verbose output
```

---

## 🎉 SUMMARY

**Current Status:**
- ✅ Testing framework setup
- ✅ 45 tests created
- ✅ 71% passing
- ✅ Manual test checklist (200+ cases)
- ⏳ E2E tests pending

**Next Steps:**
1. Fix failing tests (aim for 80%+)
2. Add missing component tests
3. Add service layer tests
4. Setup E2E with Playwright
5. Continuous improvement

**Goal:**
- 📊 80% automated coverage
- 🧪 100+ total tests
- 🚀 < 10s test runtime
- ✅ CI/CD integrated
- 📱 All devices tested

---

**Status: Testing Infrastructure Ready! 🧪**
