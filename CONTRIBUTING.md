# Contributing to Pen

Thank you for your interest in contributing to Pen! This guide will help you get started.

## How to Contribute

### Reporting Issues

- Use [GitHub Issues](https://github.com/poptaha423-sketch/Pen/issues) to report bugs or suggest features.
- Search existing issues before opening a new one to avoid duplicates.
- For bug reports, include: steps to reproduce, expected behavior, actual behavior, and your environment (OS, Node.js version, etc.).

### Suggesting Features

- Open an issue with the `feature` label describing the feature, its motivation, and any proposed implementation ideas.
- Keep the scope small — focused proposals are easier to evaluate and implement.

### Submitting Code

1. **Fork the repository** and create a branch from `main`:
   ```bash
   git checkout -b your-branch-name
   ```

2. **Make your changes.** Follow the coding standards below.

3. **Write tests** for any new functionality.

4. **Commit your changes** with a clear, descriptive commit message:
   ```bash
   git commit -m "Add: brief description of the change"
   ```

5. **Push your branch** and open a Pull Request against `main`:
   ```bash
   git push origin your-branch-name
   ```

6. **Describe your PR** — explain what changed, why, and link any related issues.

## Coding Standards

- **Consistency first.** Match the style of the surrounding code.
- **Keep changes focused.** One PR should address one concern.
- **Name things clearly.** Favor descriptive variable and function names over comments.
- **No dead code.** Remove unused imports, variables, and commented-out blocks.
- **Test your changes.** All new code should include tests. Run the test suite before submitting.

## Commit Message Convention

Use a short prefix to categorize commits:

| Prefix    | Usage                          |
|-----------|--------------------------------|
| `Add:`    | New feature or file            |
| `Fix:`    | Bug fix                        |
| `Update:` | Non-breaking change to existing code |
| `Remove:` | Deleting code or files         |
| `Docs:`   | Documentation only             |
| `Test:`   | Adding or updating tests       |
| `Refactor:` | Code restructuring (no behavior change) |

Example: `Fix: prevent crash when opening empty file`

## Development Workflow

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Run tests
npm test

# Lint the code
npm run lint
```

> **Note:** These commands will be available once the project scaffolding is in place. Check back as development progresses.

## Pull Request Guidelines

- PRs should be small and focused — avoid mixing unrelated changes.
- All CI checks must pass before merging.
- At least one maintainer review is required.
- Rebase on `main` if your branch falls behind.

## Getting Help

If you have questions or need guidance, open a [Discussion](https://github.com/poptaha423-sketch/Pen/discussions) or comment on the relevant issue.

Thank you for helping build Pen!
