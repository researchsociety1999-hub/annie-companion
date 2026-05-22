import React, { useEffect, useRef, useState, useCallback } from 'react'
import { usePetAnimation } from './usePetAnimation'
import { useDraggable } from './useDraggable'
import styles from './PetView.module.css'

export function PetView() {
  const petRef = useRef<HTMLDivElement>(null)
  const { state, frame, triggerEmotion } = usePetAnimation()
  const { position, isDragging, handlers } = useDraggable(petRef)
  const [showBubble, setShowBubble] = useState(false)
  const [bubbleText, setBubbleText] = useState('')

  // Listen for Annie's chat responses to show speech bubble
  useEffect(() => {
    const handler = (text: string) => {
      setBubbleText(text.slice(0, 120))
      setShowBubble(true)
      triggerEmotion('happy')
      setTimeout(() => setShowBubble(false), 5000)
    }
    window.annie?.on('pet:bubble', handler)
    return () => window.annie?.off('pet:bubble', handler)
  }, [triggerEmotion])

  const handleClick = useCallback(() => {
    if (!isDragging) {
      triggerEmotion('happy')
      window.annie?.openChat()
    }
  }, [isDragging, triggerEmotion])

  return (
    <div className={styles.root}>
      <div
        ref={petRef}
        className={styles.pet}
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
        onClick={handleClick}
        {...handlers}
        data-state={state}
      >
        {/* Speech bubble */}
        {showBubble && (
          <div className={styles.bubble}>
            <span>{bubbleText}</span>
            <div className={styles.bubbleTail} />
          </div>
        )}

        {/* Annie sprite — replace with real sprite sheets in assets/ */}
        <div className={styles.sprite} data-frame={frame} data-state={state}>
          <AnnieSprite state={state} />
        </div>
      </div>
    </div>
  )
}

// Inline SVG sprite placeholder — replace with actual sprite sheets
function AnnieSprite({ state }: { state: string }) {
  const colors: Record<string, string> = {
    idle: '#a78bfa',
    walk: '#818cf8',
    drag: '#f472b6',
    happy: '#fbbf24',
    sad: '#60a5fa',
    thinking: '#34d399',
    sleep: '#6b7280',
    chat: '#a78bfa',
    fall: '#fb923c'
  }
  const color = colors[state] ?? '#a78bfa'

  return (
    <svg width="80" height="120" viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="40" cy="85" rx="22" ry="28" fill={color} opacity="0.9" />
      {/* Head */}
      <circle cx="40" cy="42" r="26" fill={color} />
      {/* Eyes */}
      <ellipse cx="32" cy="40" rx="4" ry="5" fill="#fff" />
      <ellipse cx="48" cy="40" rx="4" ry="5" fill="#fff" />
      <circle cx="33" cy="41" r="2.5" fill="#1a1825" />
      <circle cx="49" cy="41" r="2.5" fill="#1a1825" />
      {/* Mouth */}
      {state === 'happy' || state === 'chat' ? (
        <path d="M33 52 Q40 58 47 52" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : state === 'sad' ? (
        <path d="M33 56 Q40 50 47 56" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : (
        <rect x="33" y="52" width="14" height="2" rx="1" fill="#fff" opacity="0.6" />
      )}
      {/* Ears */}
      <path d="M17 30 L14 12 L26 24 Z" fill={color} />
      <path d="M63 30 L66 12 L54 24 Z" fill={color} />
      {/* Sleep zzz */}
      {state === 'sleep' && (
        <text x="56" y="20" fill="#9ca3af" fontSize="12" fontWeight="bold">z</text>
      )}
    </svg>
  )
}
