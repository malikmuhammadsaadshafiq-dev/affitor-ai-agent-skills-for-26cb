# Frontend E2E Tests (Playwright)

Comprehensive end-to-end smoke tests for the Affitor frontend.

## Test Coverage

### Landing Page Tests
- ✅ Page loads successfully
- ✅ Navigation menu renders
- ✅ Hero section displays

### Skills Grid Tests
- ✅ Skills grid renders with data
- ✅ Pagination works
- ✅ Filter by category narrows results
- ✅ Filter by tier shows matching skills
- ✅ Search functionality works
- ✅ Skill detail page loads

### Playground Tests
- ✅ Playground page loads
- ✅ Skill selection works
- ✅ Form submission works
- ✅ Results display correctly

### Dashboard Tests
- ✅ Dashboard page loads
- ✅ Metrics display
- ✅ Charts render with mock data

### Navigation & Authentication
- ✅ Navigation between pages works
- ✅ Signup form appears
- ✅ Login flow works

### Responsive Design
- ✅ Mobile viewport (375x667)
- ✅ Hamburger menu on mobile
- ✅ Touch interactions

### Error Handling
- ✅ 404 page handling
- ✅ Network error recovery

**Total: 25 test scenarios**

## Running Tests

### Install Dependencies
```bash
cd frontend
npm install
npx playwright install
```

### Run All Tests
```bash
npm run test:e2e
# or
npx playwright test
```

### Run Specific Test File
```bash
npx playwright test e2e/smoke.spec.ts
```

### Run Specific Test
```bash
npx playwright test -g "Skills grid renders"
```

### Run with UI Mode
```bash
npx playwright test --ui
```

### Run with Debug Mode
```bash
npx playwright test --debug
```

### Run with Trace
```bash
npx playwright test --trace on
```

### Run in Headed Mode (see browser)
```bash
npx playwright test --headed
```

### Run Against Specific Base URL
```bash
BASE_URL=http://localhost:3000 npx playwright test
```

### Run in Parallel
```bash
npx playwright test --workers=4
```

### Run Single-threaded (Sequential)
```bash
npx playwright test --workers=1
```

## Configuration

### playwright.config.ts
```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

## Test Structure

### Page Object Pattern (Optional Future Enhancement)
```typescript
import { Page } from '@playwright/test';

class SkillsPage {
  constructor(private page: Page) {}
  
  async goto() {
    await this.page.goto('/skills');
  }
  
  async filterByCategory(category: string) {
    const filter = this.page.locator('[data-testid="filter-category"]');
    await filter.selectOption(category);
  }
}
```

## Test Selectors Strategy

### Preferred Order
1. Data attributes: `data-testid="skill-card"`
2. Semantic roles: `[role="article"]`
3. Text content: `has-text("Skills")`
4. Placeholders/Labels: `[aria-label*="category"]`
5. Last resort: CSS selectors

### Good Test IDs
```tsx
// Good - specific and meaningful
<div data-testid="skill-card">
<button data-testid="submit">
<input data-testid="search-input">

// Avoid - too generic
<div data-testid="container">
<button data-testid="btn">
```

## Common Assertions

```typescript
// Visibility
await expect(element).toBeVisible();
await expect(element).toBeHidden();

// Content
await expect(page).toHaveTitle(/Affitor/);
await expect(element).toContainText('Expected');
await expect(element).toHaveAttribute('href', '/skills');

// State
await expect(element).toBeEnabled();
await expect(element).toBeDisabled();
await expect(element).toBeChecked();

// Count
expect(await elements.count()).toBe(5);
expect(await elements.count()).toBeGreaterThan(0);
```

## Handling Asynchronous Operations

```typescript
// Wait for element to appear
await page.waitForSelector('[data-testid="result"]');

// Wait for network to settle
await page.waitForLoadState('networkidle');

// Wait for condition
await expect(element).toBeVisible({ timeout: 5000 });

// Wait for response
const responsePromise = page.waitForResponse(
  response => response.url().includes('/api/skills')
);
```

## Test Data Strategy

### Mock Data
- Tests use live API during e2e (if available)
- Falls back to mock data in CI
- Seeded database for reproducibility

### User Credentials
```typescript
// Create during test setup or use fixtures
const email = `test-${Date.now()}@example.com`;
const password = 'TestPassword123!';
```

## CI/CD Integration

### GitHub Actions
```yaml
- name: Run E2E Tests
  run: |
    cd frontend
    npm install
    npm run test:e2e
    
- name: Upload Traces
  if: always()
  uses: actions/upload-artifact@v2
  with:
    name: playwright-report
    path: playwright-report/
```

## Performance Considerations

- Tests run in parallel by default
- Each test is independent
- Reuses web server between tests
- Screenshot/trace only on failure

## Debugging Tests

### See What's Happening
```bash
npx playwright test --headed --debug
```

### Step Through Code
- Click "Step over" in Inspector
- Add `await page.pause()` for breakpoints

### View Failure Screenshots
```bash
ls playwright-report/
```

### View Trace Files
```bash
npx playwright show-trace trace.zip
```

## Handling Flaky Tests

### Common Causes
- Network latency
- Timing issues
- Missing waits
- Viewport differences

### Solutions
```typescript
// Add explicit wait
await page.waitForLoadState('networkidle');

// Use stable selectors
await page.locator('[data-testid="element"]').click();

// Add retry logic
await expect(element).toBeVisible({ timeout: 10000 });

// Handle timing
await page.waitForTimeout(500); // Use sparingly
```

## Best Practices

✅ **DO**
- Use data attributes for selection
- Wait for specific conditions
- Test user workflows (not implementation)
- Keep tests independent
- Use descriptive test names
- Assert meaningful outcomes

❌ **DON'T**
- Test internal state/props
- Use brittle CSS selectors
- Hardcode waits (`setTimeout`)
- Share state between tests
- Make unnecessary network calls
- Assert on implementation details

## Maintenance

### Regular Tasks
1. Update selectors if UI changes
2. Review and fix flaky tests
3. Add tests for new features
4. Remove tests for deprecated features
5. Update mock data as needed

### Test Health
- Monitor failure rates
- Track test duration
- Update retry logic
- Keep dependencies current

## Accessibility Testing (Future Enhancement)

```typescript
import { injectAxe, checkA11y } from 'axe-playwright';

test('page should pass axe accessibility scan', async ({ page }) => {
  await page.goto('/');
  await injectAxe(page);
  await checkA11y(page);
});
```

## Visual Testing (Future Enhancement)

```typescript
test('skill card should look correct', async ({ page }) => {
  await page.goto('/skills');
  const card = page.locator('[data-testid="skill-card"]').first();
  await expect(card).toHaveScreenshot();
});
```

## References

- [Playwright Documentation](https://playwright.dev/)
- [Locator Best Practices](https://playwright.dev/docs/locators)
- [Testing Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)
