import { useState, useCallback, useRef, RefObject } from 'react'
import type { PetPosition } from '@shared/types'

export function useDraggable(ref: RefObject<HTMLElement>) {
  const [position, setPosition] = useState<PetPosition>({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef<{ mouseX: number; mouseY: number; posX: number; posY: number } | null>(null)

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    dragStart.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      posX: position.x,
      posY: position.y
    }
    setIsDragging(true)

    const onMouseMove = (ev: MouseEvent) => {
      if (!dragStart.current) return
      setPosition({
        x: dragStart.current.posX + (ev.clientX - dragStart.current.mouseX),
        y: dragStart.current.posY + (ev.clientY - dragStart.current.mouseY)
      })
    }

    const onMouseUp = () => {
      setIsDragging(false)
      dragStart.current = null
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseup', onMouseUp)
      // Save position
      window.annie?.on('pet:position-save', position)
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
  }, [position])

  return {
    position,
    isDragging,
    handlers: { onMouseDown }
  }
}
