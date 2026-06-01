# Architecture

This document describes the planned architecture of Pen. As the project is in its early stages, this serves as a design guide for contributors. The architecture will evolve — significant changes should be discussed in an issue before implementation.

## Design Principles

1. **Simplicity** — Prefer straightforward solutions. Avoid unnecessary abstraction layers.
2. **Modularity** — Each component has a single responsibility and a well-defined interface.
3. **Offline-first** — All data is stored locally. The app must work without network access.
4. **Performance** — The editor must feel instant. Minimize startup time and input latency.

## High-Level Overview

```
┌─────────────────────────────────────────────────┐
│                   UI Shell                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────────┐  │
│  │ Sidebar  │  │  Editor  │  │   Toolbar    │  │
│  │ (files)  │  │  (main)  │  │  (actions)   │  │
│  └────┬─────┘  └────┬─────┘  └──────┬───────┘  │
│       │              │               │          │
└───────┼──────────────┼───────────────┼──────────┘
        │              │               │
   ┌────▼────┐    ┌────▼────┐    ┌─────▼─────┐
   │ Storage │    │ Editor  │    │  Search   │
   │  Layer  │    │  Core   │    │  Index    │
   └────┬────┘    └────┬────┘    └─────┬─────┘
        │              │               │
        └──────────────┴───────────────┘
                       │
              ┌────────▼────────┐
              │   File System   │
              └─────────────────┘
```

## Component Details

### 1. Editor Core

The central text editing engine.

**Responsibilities:**
- Text input handling and cursor management
- Markdown parsing and syntax highlighting
- Undo/redo history
- Line numbering and word count

**Planned approach:**
- Use a well-tested editor library (e.g., [CodeMirror](https://codemirror.net/) or [ProseMirror](https://prosemirror.net/)) as the foundation rather than building from scratch.
- Keep the editor adapter thin — wrap the library behind a stable internal API so it can be swapped if needed.

**Key interfaces:**
```
EditorCore
  ├── openDocument(id: string): void
  ├── getContent(): string
  ├── setContent(content: string): void
  ├── onContentChange(callback): void
  ├── undo(): void
  └── redo(): void
```

### 2. Storage Layer

Handles reading, writing, and organizing documents on disk.

**Responsibilities:**
- CRUD operations on documents (create, read, update, delete)
- File watching for external changes
- Auto-save with debouncing
- Document metadata management (title, timestamps, tags)

**Planned approach:**
- Abstract the file system behind an interface so storage backends can be swapped (e.g., local FS, IndexedDB for web builds, or cloud sync in the future).
- Store documents as plain Markdown files in a user-configurable directory.
- Maintain a lightweight metadata index (JSON) for fast listing and search.

**Key interfaces:**
```
StorageLayer
  ├── listDocuments(): Document[]
  ├── getDocument(id: string): Document
  ├── saveDocument(doc: Document): void
  ├── deleteDocument(id: string): void
  └── watchForChanges(callback): void
```

### 3. UI Shell

The application frame that hosts the editor, sidebar, and toolbar.

**Responsibilities:**
- Application layout and navigation
- Theming (light/dark mode)
- Keyboard shortcut routing
- Window management (resize, fullscreen)

**Planned approach:**
- Keep the UI minimal — the editor should occupy most of the screen.
- Use a component-based framework (e.g., React, Svelte, or Vue — to be decided).
- Sidebar is collapsible and shows a file tree.
- Toolbar provides quick actions (new file, search, settings).

### 4. Search Index

Enables full-text search across all local documents.

**Responsibilities:**
- Index document content on save
- Query with substring and keyword matching
- Return ranked results with context snippets

**Planned approach:**
- Use a lightweight client-side search library (e.g., [MiniSearch](https://lucaong.github.io/minisearch/) or [Fuse.js](https://fusejs.io/)).
- Re-index incrementally when documents change, not on every query.
- Keep the index in memory during a session; persist to disk for fast startup.

## Data Flow

### Document Editing

```
User types → Editor Core → onContentChange →
  ├── UI updates (live preview)
  ├── Storage Layer (auto-save, debounced)
  └── Search Index (re-index document)
```

### File Open

```
User clicks file in Sidebar →
  Storage Layer.getDocument(id) →
  Editor Core.setContent(content) →
  UI renders document
```

### Search

```
User enters query →
  Search Index.query(term) →
  Return matching documents with snippets →
  UI displays results in Sidebar
```

## Technology Decisions (Pending)

| Decision              | Options Under Consideration     | Status    |
|-----------------------|---------------------------------|-----------|
| Language              | TypeScript                      | Likely    |
| UI Framework          | React, Svelte, Vue              | Undecided |
| Editor Library        | CodeMirror, ProseMirror         | Undecided |
| Desktop Wrapper       | Electron, Tauri                 | Undecided |
| Search Library        | MiniSearch, Fuse.js             | Undecided |
| Build Tool            | Vite                            | Likely    |

## Future Considerations

These are not in scope for the initial version but may be added later:

- **Cloud sync** — Optional syncing via a provider (e.g., Git, S3, or a custom backend)
- **Plugin system** — Allow third-party extensions for custom functionality
- **Collaboration** — Real-time collaborative editing
- **Export** — PDF, HTML, and DOCX export from Markdown
- **Mobile support** — Responsive or native mobile app

## Contributing to the Architecture

If you want to propose a change to the architecture:

1. Open an issue describing the change and its motivation.
2. Discuss trade-offs with maintainers.
3. Once agreed, update this document as part of your implementation PR.
