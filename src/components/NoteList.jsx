import './NoteList.css'

function NoteList({ notes, onDelete }) {
  if (notes.length === 0) {
    return <p className="note-list-empty">No notes yet. Create your first note above!</p>
  }

  return (
    <ul className="note-list">
      {notes.map((note) => (
        <li key={note.id} className="note-card">
          <div className="note-card-header">
            <h3 className="note-card-title">{note.title}</h3>
            <button
              className="note-card-delete"
              type="button"
              onClick={() => onDelete(note.id)}
              aria-label={`Delete "${note.title}"`}
            >
              &times;
            </button>
          </div>
          <p className="note-card-body">{note.body}</p>
          <time className="note-card-date" dateTime={note.createdAt}>
            {new Date(note.createdAt).toLocaleString()}
          </time>
        </li>
      ))}
    </ul>
  )
}

export default NoteList
