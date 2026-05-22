// Phase 2: Persistent memory store
// This is a stub for the memory layer. Full implementation in Phase 2.
// Will use SQLite (better-sqlite3) or JSON files for session history.

import type { ChatSession, ChatMessage } from '../../shared/types'

export interface MemoryStore {
  saveSession(session: ChatSession): Promise<void>
  loadLastSession(): Promise<ChatSession | null>
  getAllSessions(): Promise<ChatSession[]>
  clearAll(): Promise<void>
}

// In-memory stub for MVP
export class InMemoryStore implements MemoryStore {
  private sessions: Map<string, ChatSession> = new Map()

  async saveSession(session: ChatSession) {
    this.sessions.set(session.id, session)
  }

  async loadLastSession(): Promise<ChatSession | null> {
    const all = [...this.sessions.values()]
    return all.sort((a, b) => b.updatedAt - a.updatedAt)[0] ?? null
  }

  async getAllSessions(): Promise<ChatSession[]> {
    return [...this.sessions.values()]
  }

  async clearAll() {
    this.sessions.clear()
  }
}
