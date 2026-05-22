import React, { useEffect, useState } from 'react'
import type { AppSettings } from '@shared/types'
import styles from './SettingsView.module.css'

export function SettingsView() {
  const [settings, setSettings] = useState<AppSettings | null>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    window.annie?.getSettings().then(setSettings)
  }, [])

  if (!settings) return <div className={styles.loading}>Loading...</div>

  const handleSave = async () => {
    await window.annie?.setSettings(settings)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className={styles.root}>
      <h1 className={styles.title}>Settings</h1>

      <section className={styles.section}>
        <h2>AI Brain</h2>
        <label className={styles.label}>
          OpenRouter API Key
          <input
            className={styles.input}
            type="password"
            value={settings.brain.openRouterApiKey ?? ''}
            onChange={e => setSettings({ ...settings, brain: { ...settings.brain, openRouterApiKey: e.target.value } })}
            placeholder="sk-or-..."
          />
        </label>
        <label className={styles.label}>
          Model
          <input
            className={styles.input}
            value={settings.brain.openRouterModel}
            onChange={e => setSettings({ ...settings, brain: { ...settings.brain, openRouterModel: e.target.value } })}
            placeholder="openai/gpt-4o-mini"
          />
        </label>
        <label className={styles.label}>
          System Prompt
          <textarea
            className={styles.textarea}
            value={settings.brain.systemPrompt}
            onChange={e => setSettings({ ...settings, brain: { ...settings.brain, systemPrompt: e.target.value } })}
            rows={5}
          />
        </label>
      </section>

      <section className={styles.section}>
        <h2>Voice (TTS)</h2>
        <label className={styles.label}>
          <input
            type="checkbox"
            checked={settings.tts.enabled}
            onChange={e => setSettings({ ...settings, tts: { ...settings.tts, enabled: e.target.checked } })}
          />
          Enable voice output
        </label>
      </section>

      <section className={styles.section}>
        <h2>Pet</h2>
        <label className={styles.label}>
          <input
            type="checkbox"
            checked={settings.pet.alwaysOnTop}
            onChange={e => setSettings({ ...settings, pet: { ...settings.pet, alwaysOnTop: e.target.checked } })}
          />
          Always on top
        </label>
        <label className={styles.label}>
          <input
            type="checkbox"
            checked={settings.pet.startOnBoot}
            onChange={e => setSettings({ ...settings, pet: { ...settings.pet, startOnBoot: e.target.checked } })}
          />
          Launch on startup
        </label>
      </section>

      <button className={styles.saveBtn} onClick={handleSave}>
        {saved ? '✓ Saved!' : 'Save Settings'}
      </button>
    </div>
  )
}
