# Pen

A lightweight, distraction-free writing tool designed for simplicity and speed. Pen helps you capture thoughts, draft documents, and organize notes without getting in your way.

## Table of Contents

- [Overview](#overview)
- [Features (Planned)](#features-planned)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Contributing](#contributing)
- [License](#license)

## Overview

Pen is built around a core philosophy: **writing should be effortless**. The tool provides a clean, minimal interface that stays out of your way while offering the essential features writers need — fast file creation, Markdown support, and a responsive editing experience.

This project is in its early stages. See [Features (Planned)](#features-planned) for the roadmap and [Architecture](docs/ARCHITECTURE.md) for the technical design.

## Features (Planned)

- **Distraction-free editor** — Minimal UI focused on the writing experience
- **Markdown support** — Write in Markdown with live preview
- **File management** — Create, open, save, and organize documents
- **Search** — Full-text search across all documents
- **Theming** — Light and dark mode support
- **Cross-platform** — Runs on macOS, Linux, and Windows
- **Offline-first** — All data stored locally; no account required

## Getting Started

### Prerequisites

> **Note:** The tech stack has not been finalized yet. The prerequisites below reflect the planned setup. Check back as the project evolves.

- [Node.js](https://nodejs.org/) >= 18.x
- [npm](https://www.npmjs.com/) >= 9.x (or [yarn](https://yarnpkg.com/) / [pnpm](https://pnpm.io/))
- [Git](https://git-scm.com/)

### Installation

```bash
# Clone the repository
git clone https://github.com/poptaha423-sketch/Pen.git
cd Pen

# Install dependencies (once available)
npm install
```

### Running Locally

```bash
# Start the development server (once available)
npm run dev
```

The app will be available at `http://localhost:3000` (default).

## Project Structure

The planned directory layout:

```
Pen/
├── docs/                  # Documentation and architecture decisions
│   └── ARCHITECTURE.md    # Detailed architecture overview
├── src/                   # Application source code
│   ├── components/        # UI components
│   ├── editor/            # Core editor logic
│   ├── storage/           # File and data persistence
│   ├── search/            # Search indexing and querying
│   └── main.ts            # Application entry point
├── tests/                 # Test suites
├── public/                # Static assets
├── CONTRIBUTING.md        # Contributor guidelines
├── README.md              # This file
└── package.json           # Dependencies and scripts
```

## Architecture

Pen follows a modular architecture with clear separation of concerns. The high-level components are:

1. **Editor Core** — Text editing engine with Markdown parsing
2. **Storage Layer** — Local file system abstraction for reading/writing documents
3. **UI Shell** — Minimal application shell and navigation
4. **Search Index** — Lightweight full-text search over local documents

For a detailed breakdown, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Contributing

We welcome contributions! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to get started, coding standards, and the pull request process.

## License

This project is not yet licensed. A license will be added as the project matures.