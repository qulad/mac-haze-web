# mac-haze-web

> ⏸ **Design in progress** — waiting for UX designer. This is a placeholder.

Nuxt 3 frontend for [mac-haze](https://github.com/qulad/mac-haze).

## Docs

- [Architecture](docs/ARCHITECTURE.md)
- [Tauri Bridge](docs/TAURI-BRIDGE.md)
- [Testing](docs/TESTING.md)

## Setup

```bash
pnpm install
pnpm dev        # localhost:3000
pnpm generate   # static output → .output/public/
```

## Used as submodule in mac-haze-app

```bash
# From mac-haze-app root
git submodule add https://github.com/qulad/mac-haze-web web
```
