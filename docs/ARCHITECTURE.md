# mac-haze-web Architecture

## Overview

Nuxt 3 SPA (ssr: false) — frontend for the mac-haze Tauri app.
Communicates with Rust backend via Tauri's `invoke()` IPC.

## Nuxt + Tauri Constraints

- **`ssr: false`** — mandatory, no server in production
- **`hashMode: true`** — mandatory for `tauri://` asset protocol (no HTTP server)
- Dev: Vite dev server on `localhost:3000`, Tauri webview points at it
- Prod: `nuxt generate` → `.output/public/` → bundled into `.app` by Tauri

## Structure

```
src/
├── pages/
│   ├── index.vue       # Library
│   ├── friends.vue     # Friends list
│   ├── downloads.vue   # Download queue
│   └── settings.vue    # API key, paths
├── components/
│   ├── library/
│   ├── friends/
│   └── downloads/
├── composables/
│   ├── useTauri.ts     # invoke() + event listener wrappers
│   ├── useSteamApi.ts  # Steam Web API calls
│   └── useDownloads.ts # Download state
└── stores/             # Pinia
    ├── library.ts
    ├── friends.ts
    └── onboarding.ts
```

## Tauri Bridge

All `invoke()` calls are wrapped in `composables/useTauri.ts`.
This keeps the mock boundary clean for Vitest tests.

```typescript
// composables/useTauri.ts
import { invoke } from '@tauri-apps/api/core'
import { listen } from '@tauri-apps/api/event'

export const useTauri = () => ({ invoke, listen })
```

In tests, mock `useTauri` to avoid needing a real Tauri runtime.
