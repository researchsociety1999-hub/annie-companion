// Phase 2: Behavior scheduler for proactive greetings and time-based behaviors
// Stub for MVP — wire into main process in Phase 2.

type ScheduledBehavior = {
  id: string
  triggerHour: number
  triggerMinute: number
  action: () => void
  lastFiredDate: string | null
}

export class BehaviorScheduler {
  private behaviors: ScheduledBehavior[] = []
  private interval: ReturnType<typeof setInterval> | null = null

  register(behavior: ScheduledBehavior) {
    this.behaviors.push(behavior)
  }

  start() {
    this.interval = setInterval(() => this.tick(), 60_000)
  }

  stop() {
    if (this.interval) clearInterval(this.interval)
  }

  private tick() {
    const now = new Date()
    const today = now.toDateString()
    const h = now.getHours()
    const m = now.getMinutes()

    this.behaviors.forEach(b => {
      if (b.triggerHour === h && b.triggerMinute === m && b.lastFiredDate !== today) {
        b.lastFiredDate = today
        b.action()
      }
    })
  }
}
