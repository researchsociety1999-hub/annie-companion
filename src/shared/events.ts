// IPC channel names — single source of truth for main ↔ renderer communication

export const IPC = {
  // Chat
  CHAT_SEND: 'chat:send',
  CHAT_RESPONSE: 'chat:response',
  CHAT_ERROR: 'chat:error',
  CHAT_STREAM_CHUNK: 'chat:stream-chunk',
  CHAT_STREAM_END: 'chat:stream-end',
  CHAT_CLEAR: 'chat:clear',

  // Pet
  PET_POSITION_SAVE: 'pet:position-save',
  PET_ANIMATION_SET: 'pet:animation-set',

  // Settings
  SETTINGS_GET: 'settings:get',
  SETTINGS_SET: 'settings:set',
  SETTINGS_RESET: 'settings:reset',

  // TTS
  TTS_SPEAK: 'tts:speak',
  TTS_STOP: 'tts:stop',

  // Window
  WINDOW_HIDE: 'window:hide',
  WINDOW_SHOW: 'window:show',
  WINDOW_CHAT_OPEN: 'window:chat-open',
  WINDOW_CHAT_CLOSE: 'window:chat-close',

  // App
  APP_QUIT: 'app:quit',
  APP_VERSION: 'app:version'
} as const

export type IPCChannel = (typeof IPC)[keyof typeof IPC]
