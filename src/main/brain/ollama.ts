import { ChatMessage, AIResponse } from '../../shared/types'

// Ollama local adapter — Phase 3
// Ollama must be running locally: https://ollama.com

export class OllamaAdapter {
  constructor(
    private baseUrl: string = 'http://localhost:11434',
    private model: string = 'llama3'
  ) {}

  async sendMessage(
    messages: ChatMessage[],
    systemPrompt: string
  ): Promise<AIResponse> {
    const body = {
      model: this.model,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.map(m => ({ role: m.role, content: m.content }))
      ],
      stream: false
    }

    const res = await fetch(`${this.baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })

    if (!res.ok) {
      throw new Error(`Ollama error ${res.status}`)
    }

    const data = await res.json()
    return { content: data.message.content }
  }

  async healthCheck(): Promise<boolean> {
    try {
      const res = await fetch(`${this.baseUrl}/api/tags`)
      return res.ok
    } catch {
      return false
    }
  }
}
