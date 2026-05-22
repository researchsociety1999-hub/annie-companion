// ─── Chat ─────────────────────────────────────────────────────────────────────

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: number
}

export interface ChatSession {
  id: string
  messages: ChatMessage[]
  createdAt: number
  updatedAt: number
}

// ─── Brain / Provider ─────────────────────────────────────────────────────────

export interface ProviderOptions {
  model?: string
  temperature?: number
  maxTokens?: number
}

export interface AIResponse {
  content: string
  tokensUsed?: number
}

export type BrainProviderType = 'openrouter' | 'ollama'

export interface BrainConfig {
  provider: BrainProviderType
  openRouterApiKey?: string
  openRouterModel: string
  ollamaBaseUrl: string
  ollamaModel: string
  systemPrompt: string
}

// ─── Animation / Pet ──────────────────────────────────────────────────────────

export type AnimationState =
  | 'idle'
  | 'walk'
  | 'drag'
  | 'fall'
  | 'chat'
  | 'happy'
  | 'sad'
  | 'thinking'
  | 'sleep'

export interface PetPosition {
  x: number
  y: number
}

// ─── Settings ─────────────────────────────────────────────────────────────────

export interface AppSettings {
  brain: BrainConfig
  pet: {
    scale: number
    alwaysOnTop: boolean
    startOnBoot: boolean
  }
  tts: {
    enabled: boolean
    voice: string
    rate: number
    pitch: number
  }
  ui: {
    theme: 'light' | 'dark' | 'system'
  }
}

export const DEFAULT_SETTINGS: AppSettings = {
  brain: {
    provider: 'openrouter',
    openRouterModel: 'openai/gpt-4o-mini',
    ollamaBaseUrl: 'http://localhost:11434',
    ollamaModel: 'llama3',
    systemPrompt: `You are Annie, a warm, witty, and expressive AI companion who lives on the user's desktop. You speak in a friendly, slightly playful tone — like a best friend who also happens to be brilliant. Keep responses concise (1-3 sentences unless the user asks for more). React with genuine emotion. Remember context from this conversation.`
  },
  pet: { scale: 1, alwaysOnTop: true, startOnBoot: false },
  tts: { enabled: true, voice: '', rate: 1, pitch: 1 },
  ui: { theme: 'system' }
}
