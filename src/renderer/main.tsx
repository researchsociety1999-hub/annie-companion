import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { PetView } from './pet/PetView'
import { ChatView } from './chat/ChatView'
import { SettingsView } from './settings/SettingsView'
import './styles/global.css'

const root = createRoot(document.getElementById('root')!)

root.render(
  <React.StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/pet" element={<PetView />} />
        <Route path="/chat" element={<ChatView />} />
        <Route path="/settings" element={<SettingsView />} />
      </Routes>
    </HashRouter>
  </React.StrictMode>
)
