import { useState } from 'react'
import './NoteEditor.css'

function NoteEditor({ onSave }) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmedBody = body.trim()
    if (!trimmedBody) return
    onSave(title.trim() || 'Untitled', trimmedBody)
    setTitle('')
    setBody('')
  }

  return (
    <form className="note-editor" onSubmit={handleSubmit}>
      <input
        className="note-editor-title"
        type="text"
        placeholder="Note title (optional)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="note-editor-body"
        placeholder="Write your note here..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={5}
      />
      <button className="note-editor-save" type="submit" disabled={!body.trim()}>
        Save Note
      </button>
    </form>
  )
}

export default NoteEditor
