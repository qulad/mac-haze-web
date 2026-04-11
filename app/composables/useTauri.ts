import { invoke as tauriInvoke } from '@tauri-apps/api/core'
import { listen as tauriListen } from '@tauri-apps/api/event'

/**
 * Thin wrapper so tests can mock at this boundary.
 * All Tauri IPC goes through here — never import @tauri-apps/api directly.
 */
export const useTauri = () => ({ invoke: tauriInvoke, listen: tauriListen })
