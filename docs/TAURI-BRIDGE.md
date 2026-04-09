# Tauri Bridge

## invoke() Commands

| Command | Args | Returns |
|---|---|---|
| `onboarding_login` | `{ username, password }` | `OnboardingState` |
| `onboarding_submit_guard` | `{ code }` | `OnboardingState` |
| `onboarding_validate_api_key` | `{ api_key }` | `OnboardingState` |
| `onboarding_status` | — | `OnboardingState` |
| `download_game` | `{ app_id, install_path }` | `void` |
| `list_owned_apps` | — | `number[]` |
| `launch_game` | `{ exe_path }` | `void` |

## Events (Rust → Frontend)

| Event | Payload | When |
|---|---|---|
| `onboarding_state` | `OnboardingState` | Any state transition |
| `onboarding_steamguard` | `OnboardingState` | 2FA code required |
| `onboarding_complete` | `OnboardingState` | Onboarding finished |
| `download_progress` | `{ percent, downloaded_bytes, total_bytes }` | During download |
| `download_complete` | — | Download finished |
| `download_failed` | `{ reason }` | Download failed |

## Usage Example

```typescript
const { invoke, listen } = useTauri()

// Start login
const state = await invoke('onboarding_login', { username, password })

// Listen for Steam Guard prompt
const unlisten = await listen('onboarding_steamguard', () => {
  showSteamGuardModal.value = true
})
onUnmounted(unlisten)
```
