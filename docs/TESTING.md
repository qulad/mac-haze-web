# Testing (mac-haze-web)

## Stack

- **Vitest** — component & composable unit tests
- **Playwright** — E2E tests against running Tauri app

## Mocking Tauri

In Vitest, mock `useTauri` composable:

```typescript
vi.mock('~/composables/useTauri', () => ({
  useTauri: () => ({
    invoke: vi.fn().mockResolvedValue({ state: 'apiKeyPending', steamId: 123n }),
    listen: vi.fn().mockResolvedValue(() => {}),
  }),
}))
```

## Running Tests

```bash
# Component tests
pnpm test

# E2E (requires Tauri app running)
pnpm playwright test
```
