import { useState, useEffect } from 'react'
import NoteEditor from './components/NoteEditor'
import NoteList from './components/NoteList'
import './App.css'

const STORAGE_KEY = 'pen-notes'

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function App() {
  const [notes, setNotes] = useState(loadNotes)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  function handleSave(title, body) {
    const note = {
      id: crypto.randomUUID(),
      title,
      body,
      createdAt: new Date().toISOString(),
    }
    setNotes((prev) => [note, ...prev])
  }

  function handleDelete(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Pen</h1>
        <p className="subtitle">A simple note-taking app</p>
      </header>
      <main className="app-main">
        <NoteEditor onSave={handleSave} />
        <NoteList notes={notes} onDelete={handleDelete} />
      </main>
    </div>
  )
}

export default App
