import { invoke as tauriInvoke } from '@tauri-apps/api/core'
import { listen as tauriListen } from '@tauri-apps/api/event'

const isTauri = typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window

type ListenFn = typeof tauriListen
type InvokeFn = typeof tauriInvoke

const noopListen: ListenFn = () => Promise.resolve(() => {})
const noopInvoke: InvokeFn = () => Promise.reject(new Error('Not running in Tauri'))

/**
 * Thin wrapper so tests can mock at this boundary.
 * All Tauri IPC goes through here — never import @tauri-apps/api directly.
 * Safe to call in browser (listen/invoke are no-ops outside Tauri).
 */
export const useTauri = () => ({
  invoke: isTauri ? tauriInvoke : noopInvoke,
  listen: isTauri ? tauriListen : noopListen,
})
