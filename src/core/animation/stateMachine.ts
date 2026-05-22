import type { AnimationState } from '../../shared/types'

export type AnimationEvent =
  | 'drag_start'
  | 'drag_end'
  | 'click'
  | 'chat_open'
  | 'chat_close'
  | 'response_received'
  | 'sentiment_positive'
  | 'sentiment_negative'
  | 'idle_timeout'
  | 'sleep_timeout'
  | 'wake'

type Transitions = Partial<Record<AnimationEvent, AnimationState>>
type FSM = Record<AnimationState, Transitions>

export const FSM_DEFINITION: FSM = {
  idle: {
    drag_start: 'drag',
    click: 'happy',
    chat_open: 'chat',
    idle_timeout: 'idle',
    sleep_timeout: 'sleep',
    sentiment_positive: 'happy',
    sentiment_negative: 'sad'
  },
  walk: {
    drag_start: 'drag',
    idle_timeout: 'idle',
    sleep_timeout: 'sleep'
  },
  drag: {
    drag_end: 'fall'
  },
  fall: {
    drag_end: 'idle'
  },
  chat: {
    response_received: 'happy',
    chat_close: 'idle'
  },
  happy: {
    idle_timeout: 'idle',
    chat_open: 'chat'
  },
  sad: {
    idle_timeout: 'idle'
  },
  thinking: {
    response_received: 'happy',
    idle_timeout: 'idle'
  },
  sleep: {
    wake: 'idle',
    drag_start: 'drag',
    click: 'idle'
  }
}

export function transition(current: AnimationState, event: AnimationEvent): AnimationState {
  return FSM_DEFINITION[current]?.[event] ?? current
}
