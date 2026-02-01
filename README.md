# Personal Project Showcase App

A single-page React portfolio platform that lets you add projects, search them dynamically, and view a clean, responsive layout inspired by the provided mock-up.

## Features
- Add new projects with a title and description.
- Search and filter projects instantly.
- Responsive layout that matches the mock-up structure.
- Unit tests with Jest and React Testing Library.

## Getting Started

### Install dependencies
```bash
npm install
```

### Start the JSON server (db.json)
```bash
npm run server
```

### Run the app
```bash
npm run dev
```

### Run tests
```bash
npm run test
```

## Project Structure
- `src/App.jsx` - Main layout and state management.
- `src/components` - Reusable UI components.
- `src/__tests__` - Component tests.

## Notes
- Project data is persisted in `db.json` using json-server.
- The app is styled with plain CSS for easy customization.
