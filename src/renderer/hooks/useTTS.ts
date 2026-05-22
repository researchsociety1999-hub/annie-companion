import { useCallback, useRef, useEffect, useState } from 'react'
import type { AppSettings } from '@shared/types'

export function useTTS() {
  const [enabled, setEnabled] = useState(true)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  useEffect(() => {
    window.annie?.getSettings().then((s: AppSettings) => {
      setEnabled(s.tts.enabled)
    })
  }, [])

  const speak = useCallback((text: string) => {
    if (!enabled || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 1
    utterance.pitch = 1.1
    utteranceRef.current = utterance
    window.speechSynthesis.speak(utterance)
  }, [enabled])

  const stop = useCallback(() => {
    window.speechSynthesis?.cancel()
  }, [])

  return { speak, stop }
}
