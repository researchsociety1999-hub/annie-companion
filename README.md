# Annie Companion

> An AI-powered desktop companion with animated physics, OpenRouter/Ollama brain, persistent memory, and expressive emotional states.

## What is Annie?

Annie is a desktop AI companion that lives on your screen as a charming animated character. She holds conversations, reacts emotionally, remembers past interactions, and gradually becomes a trusted daily presence.

## Quick Start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Architecture

```
src/
  main/       — Electron main process
  preload/    — Secure contextBridge IPC
  renderer/   — UI (pet, chat, settings)
  core/       — Animation, brain, memory, behaviors
  shared/     — Types and events
```

## Configuration

On first launch Annie will prompt for your OpenRouter API key. Keys are stored locally via electron-store.

## Roadmap

- [x] Phase 0: Electron shell, tray, transparent pet window, IPC bridge
- [x] Phase 1: Pet animation FSM, chat panel, OpenRouter brain, TTS, settings
- [ ] Phase 2: Persistent memory, voice input, proactive greetings, emotion detection
- [ ] Phase 3: Ollama local fallback, provider abstraction
- [ ] Phase 4: Context awareness (active-win), multi-monitor
- [ ] Phase 5: Character importer, plugin API
