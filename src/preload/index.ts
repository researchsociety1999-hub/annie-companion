import { contextBridge, ipcRenderer } from 'electron'
import { IPC } from '../shared/events'
import type { AppSettings, ChatMessage } from '../shared/types'

// Expose a safe, typed API surface to the renderer
contextBridge.exposeInMainWorld('annie', {
  // ─── Settings ─────────────────────────────────────────────────────────────
  getSettings: (): Promise<AppSettings> =>
    ipcRenderer.invoke(IPC.SETTINGS_GET),

  setSettings: (partial: Partial<AppSettings>): Promise<AppSettings> =>
    ipcRenderer.invoke(IPC.SETTINGS_SET, partial),

  resetSettings: (): Promise<AppSettings> =>
    ipcRenderer.invoke(IPC.SETTINGS_RESET),

  // ─── Chat ─────────────────────────────────────────────────────────────────
  sendMessage: (text: string): Promise<{ success: boolean; message?: ChatMessage; error?: string }> =>
    ipcRenderer.invoke(IPC.CHAT_SEND, text),

  clearChat: (): Promise<boolean> =>
    ipcRenderer.invoke(IPC.CHAT_CLEAR),

  // ─── Window ───────────────────────────────────────────────────────────────
  openChat: () => ipcRenderer.send(IPC.WINDOW_CHAT_OPEN),
  closeChat: () => ipcRenderer.send(IPC.WINDOW_CHAT_CLOSE),
  hideApp: () => ipcRenderer.send(IPC.WINDOW_HIDE),

  // ─── App ──────────────────────────────────────────────────────────────────
  getVersion: (): Promise<string> =>
    ipcRenderer.invoke(IPC.APP_VERSION),

  // ─── Event listeners (renderer ← main) ────────────────────────────────────
  on: (channel: string, callback: (...args: any[]) => void) => {
    ipcRenderer.on(channel, (_event, ...args) => callback(...args))
  },
  off: (channel: string, callback: (...args: any[]) => void) => {
    ipcRenderer.removeListener(channel, callback)
  }
})
