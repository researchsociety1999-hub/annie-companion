import { Tray, Menu, nativeImage, BrowserWindow, app } from 'electron'
import path from 'path'
import { IPC } from '../shared/events'

let tray: Tray | null = null

export function createTray(petWindow: BrowserWindow): Tray {
  // Use a simple generated icon; replace with real asset in assets/
  const icon = nativeImage.createEmpty()
  tray = new Tray(icon)
  tray.setToolTip('Annie')

  const buildMenu = () =>
    Menu.buildFromTemplate([
      {
        label: 'Show Annie',
        click: () => petWindow?.show()
      },
      {
        label: 'Hide Annie',
        click: () => petWindow?.hide()
      },
      {
        label: 'Open Chat',
        click: () => petWindow?.webContents.send(IPC.WINDOW_CHAT_OPEN)
      },
      { type: 'separator' },
      {
        label: 'Settings',
        click: () => petWindow?.webContents.send(IPC.WINDOW_CHAT_OPEN)
      },
      { type: 'separator' },
      {
        label: 'Quit Annie',
        click: () => app.exit(0)
      }
    ])

  tray.setContextMenu(buildMenu())

  tray.on('double-click', () => {
    if (petWindow?.isVisible()) petWindow.hide()
    else petWindow?.show()
  })

  return tray
}
