import type { AppSettings, ChatMessage } from '../shared/types'

declare global {
  interface Window {
    annie: {
      getSettings: () => Promise<AppSettings>
      setSettings: (partial: Partial<AppSettings>) => Promise<AppSettings>
      resetSettings: () => Promise<AppSettings>
      sendMessage: (text: string) => Promise<{ success: boolean; message?: ChatMessage; error?: string }>
      clearChat: () => Promise<boolean>
      openChat: () => void
      closeChat: () => void
      hideApp: () => void
      getVersion: () => Promise<string>
      on: (channel: string, callback: (...args: any[]) => void) => void
      off: (channel: string, callback: (...args: any[]) => void) => void
    }
  }
}

export {}
