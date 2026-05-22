import { IpcMain } from 'electron'
import Store from 'electron-store'
import { AppSettings, ChatMessage } from '../shared/types'
import { IPC } from '../shared/events'
import { OpenRouterAdapter } from './brain/openrouter'

const sessionMessages: ChatMessage[] = []

export function registerIpcHandlers(ipcMain: IpcMain, store: Store<AppSettings>) {
  // ─── Settings ─────────────────────────────────────────────────────────────
  ipcMain.handle(IPC.SETTINGS_GET, () => store.store)

  ipcMain.handle(IPC.SETTINGS_SET, (_e, partial: Partial<AppSettings>) => {
    Object.entries(partial).forEach(([key, value]) => {
      store.set(key as keyof AppSettings, value)
    })
    return store.store
  })

  ipcMain.handle(IPC.SETTINGS_RESET, () => {
    store.clear()
    return store.store
  })

  // ─── Chat ─────────────────────────────────────────────────────────────────
  ipcMain.handle(IPC.CHAT_SEND, async (event, userText: string) => {
    const settings = store.store
    const brain = settings.brain

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: userText,
      timestamp: Date.now()
    }
    sessionMessages.push(userMsg)

    try {
      const adapter = new OpenRouterAdapter(
        brain.openRouterApiKey ?? '',
        brain.openRouterModel
      )
      const response = await adapter.sendMessage(
        sessionMessages,
        brain.systemPrompt
      )

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.content,
        timestamp: Date.now()
      }
      sessionMessages.push(assistantMsg)

      return { success: true, message: assistantMsg }
    } catch (err: any) {
      return { success: false, error: err.message }
    }
  })

  ipcMain.handle(IPC.CHAT_CLEAR, () => {
    sessionMessages.length = 0
    return true
  })

  // ─── App ──────────────────────────────────────────────────────────────────
  ipcMain.handle(IPC.APP_VERSION, () => process.env.npm_package_version ?? '0.1.0')
}
