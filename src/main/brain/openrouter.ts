import { ChatMessage, AIResponse } from '../../shared/types'

const OPENROUTER_BASE = 'https://openrouter.ai/api/v1'

export class OpenRouterAdapter {
  constructor(
    private apiKey: string,
    private model: string = 'openai/gpt-4o-mini'
  ) {}

  async sendMessage(
    messages: ChatMessage[],
    systemPrompt: string
  ): Promise<AIResponse> {
    if (!this.apiKey) throw new Error('OpenRouter API key not set. Please add it in Settings.')

    const body = {
      model: this.model,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.map(m => ({ role: m.role, content: m.content }))
      ],
      max_tokens: 512,
      temperature: 0.85
    }

    const res = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://github.com/researchsociety1999-hub/annie-companion',
        'X-Title': 'Annie Companion'
      },
      body: JSON.stringify(body)
    })

    if (!res.ok) {
      const errText = await res.text()
      throw new Error(`OpenRouter error ${res.status}: ${errText}`)
    }

    const data = await res.json()
    return {
      content: data.choices[0].message.content,
      tokensUsed: data.usage?.total_tokens
    }
  }

  async healthCheck(): Promise<boolean> {
    try {
      const res = await fetch(`${OPENROUTER_BASE}/models`, {
        headers: { Authorization: `Bearer ${this.apiKey}` }
      })
      return res.ok
    } catch {
      return false
    }
  }
}
