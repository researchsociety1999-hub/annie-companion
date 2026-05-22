import { BrowserWindow, screen } from 'electron'
import path from 'path'

const RENDERER_URL = 'http://localhost:5173'
const RENDERER_BUILD = path.join(__dirname, '../renderer/index.html')

function resolveRenderer(isDev: boolean, hash = '') {
  return isDev ? `${RENDERER_URL}${hash}` : `file://${RENDERER_BUILD}${hash}`
}

// ─── Pet Window ───────────────────────────────────────────────────────────────
export function createPetWindow(isDev: boolean): BrowserWindow {
  const { width: sw, height: sh } = screen.getPrimaryDisplay().workAreaSize

  const win = new BrowserWindow({
    width: 200,
    height: 200,
    x: sw - 220,
    y: sh - 240,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    hasShadow: false,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  })

  win.loadURL(resolveRenderer(isDev, '#/pet'))
  win.setIgnoreMouseEvents(false)

  if (isDev) win.webContents.openDevTools({ mode: 'detach' })

  return win
}

// ─── Chat Window ──────────────────────────────────────────────────────────────
export function createChatWindow(isDev: boolean): BrowserWindow {
  const { width: sw, height: sh } = screen.getPrimaryDisplay().workAreaSize

  const win = new BrowserWindow({
    width: 380,
    height: 560,
    x: sw - 420,
    y: sh - 600,
    frame: false,
    transparent: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: true,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  })

  win.loadURL(resolveRenderer(isDev, '#/chat'))

  return win
}
