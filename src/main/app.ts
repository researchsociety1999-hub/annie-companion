import { app, BrowserWindow, ipcMain, nativeImage } from 'electron'
import path from 'path'
import { createTray } from './tray'
import { createPetWindow, createChatWindow } from './windows'
import { registerIpcHandlers } from './ipc'
import Store from 'electron-store'
import { DEFAULT_SETTINGS, AppSettings } from '../shared/types'
import { IPC } from '../shared/events'

// ─── Store ────────────────────────────────────────────────────────────────────
export const store = new Store<AppSettings>({
  defaults: DEFAULT_SETTINGS,
  name: 'annie-settings'
})

// ─── Windows ──────────────────────────────────────────────────────────────────
export let petWindow: BrowserWindow | null = null
export let chatWindow: BrowserWindow | null = null

const isDev = process.env.NODE_ENV === 'development'

app.whenReady().then(async () => {
  petWindow = createPetWindow(isDev)
  createTray(petWindow)
  registerIpcHandlers(ipcMain, store)

  ipcMain.on(IPC.WINDOW_CHAT_OPEN, () => {
    if (!chatWindow || chatWindow.isDestroyed()) {
      chatWindow = createChatWindow(isDev)
    } else {
      chatWindow.focus()
    }
  })

  ipcMain.on(IPC.WINDOW_CHAT_CLOSE, () => {
    chatWindow?.hide()
  })

  app.on('activate', () => {
    if (!petWindow || petWindow.isDestroyed()) {
      petWindow = createPetWindow(isDev)
    }
  })
})

app.on('window-all-closed', () => {
  // Keep running in tray — do not quit
})
