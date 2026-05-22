import React, { useState, useRef, useEffect, useCallback } from 'react'
import styles from './ChatView.module.css'
import type { ChatMessage } from '@shared/types'
import { useTTS } from '../hooks/useTTS'

export function ChatView() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [apiKeyMissing, setApiKeyMissing] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const { speak } = useTTS()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Check if API key is set
  useEffect(() => {
    window.annie?.getSettings().then(s => {
      if (!s.brain.openRouterApiKey) setApiKeyMissing(true)
    })
  }, [])

  const sendMessage = useCallback(async () => {
    const text = input.trim()
    if (!text || loading) return

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now()
    }

    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    const result = await window.annie?.sendMessage(text)
    setLoading(false)

    if (result?.success && result.message) {
      setMessages(prev => [...prev, result.message!])
      speak(result.message.content)
    } else if (result?.error) {
      const errMsg: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: `Sorry, something went wrong: ${result.error}`,
        timestamp: Date.now()
      }
      setMessages(prev => [...prev, errMsg])
    }
  }, [input, loading, speak])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.avatar}>✦</div>
          <div>
            <div className={styles.name}>Annie</div>
            <div className={styles.status}>{loading ? 'thinking...' : 'online'}</div>
          </div>
        </div>
        <button className={styles.closeBtn} onClick={() => window.annie?.closeChat()}>✕</button>
      </header>

      {apiKeyMissing && (
        <div className={styles.apiKeyWarning}>
          ⚠️ No API key set. Open <strong>Settings</strong> to add your OpenRouter key.
        </div>
      )}

      <div className={styles.messages}>
        {messages.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>✦</div>
            <p>Hi! I'm Annie. Click me anytime to chat ✨</p>
          </div>
        )}
        {messages.map(msg => (
          <div key={msg.id} className={styles.message} data-role={msg.role}>
            <div className={styles.bubble}>{msg.content}</div>
            <div className={styles.time}>
              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
        {loading && (
          <div className={styles.message} data-role="assistant">
            <div className={styles.bubble}>
              <span className={styles.typing}>
                <span /><span /><span />
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className={styles.inputRow}>
        <textarea
          ref={inputRef}
          className={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Talk to Annie..."
          rows={1}
        />
        <button
          className={styles.sendBtn}
          onClick={sendMessage}
          disabled={!input.trim() || loading}
        >
          ↑
        </button>
      </div>
    </div>
  )
}
