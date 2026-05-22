import { useState, useCallback, useRef, useEffect } from 'react'
import type { AnimationState } from '@shared/types'

const IDLE_TIMEOUT = 8000
const SLEEP_TIMEOUT = 60000

export function usePetAnimation() {
  const [state, setState] = useState<AnimationState>('idle')
  const [frame, setFrame] = useState(0)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout>>()
  const sleepTimerRef = useRef<ReturnType<typeof setTimeout>>()

  const resetTimers = useCallback(() => {
    clearTimeout(idleTimerRef.current)
    clearTimeout(sleepTimerRef.current)

    idleTimerRef.current = setTimeout(() => {
      setState('idle')
      sleepTimerRef.current = setTimeout(() => setState('sleep'), SLEEP_TIMEOUT - IDLE_TIMEOUT)
    }, IDLE_TIMEOUT)
  }, [])

  useEffect(() => {
    resetTimers()
    return () => {
      clearTimeout(idleTimerRef.current)
      clearTimeout(sleepTimerRef.current)
    }
  }, [resetTimers])

  // Advance animation frames for walk/active states
  useEffect(() => {
    const interval = setInterval(() => {
      if (state === 'walk' || state === 'idle') {
        setFrame(f => (f + 1) % 4)
      }
    }, 150)
    return () => clearInterval(interval)
  }, [state])

  const triggerEmotion = useCallback((emotion: AnimationState, durationMs = 2000) => {
    setState(emotion)
    resetTimers()
    if (emotion !== 'idle' && emotion !== 'sleep' && emotion !== 'walk') {
      setTimeout(() => setState('idle'), durationMs)
    }
  }, [resetTimers])

  return { state, frame, triggerEmotion }
}
