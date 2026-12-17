# INKWELL — Stories worth sharing

A responsive editorial-style blogging and publishing application built with React, Vite, Axios, React Router, and JSON Server. Blog data is stored by the JSON Server REST API (not in browser storage).

## Requirements
- Node.js 18 or newer
- npm

## Install and run

```bash
npm install
npm run dev:all
```

This starts:
- React + Vite at **http://localhost:5173**
- JSON Server at **http://localhost:3000**

Open http://localhost:5173 in your browser. Keep the terminal running while using the application. If you prefer separate terminals, run `npm run server` and `npm run dev` independently.

## Features
- Public home page with featured editorial story and category shortcuts
- Explore page with live, case-insensitive search across title, content, author, category, and excerpt
- Article reading page with cover and optional additional images and safe YouTube embeds
- Create, edit, and delete stories through Axios REST requests
- Draft and published status
- Strict 1,000-word content limit with live word count and remaining-word feedback
- Image preview and fallback behavior
- Loading, retryable API error, and empty states
- Light and dark themes
- Responsive layouts for desktop, tablet, and mobile

## REST API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/blogs` | List blog records |
| GET | `/blogs/:id` | Read one blog |
| POST | `/blogs` | Create a blog |
| PUT | `/blogs/:id` | Replace/update a blog |
| PATCH | `/blogs/:id` | Partially update a blog |
| DELETE | `/blogs/:id` | Delete a blog |

The initial dataset is in the root `db.json` file and contains eight sample stories. JSON Server writes changes back to this file, so changes persist across browser refreshes and app restarts.

## Build for production

```bash
npm run build
npm run preview
```

The production build contains the frontend only. The JSON Server mock API must be hosted separately and the Axios base URL in `src/services/api.js` should be configured for that deployment.

## Project structure

```text
src/
  components/       Shared navigation, cards, forms, and UI states
  hooks/            Blog fetching and theme hooks
  pages/            Home, Explore, article, create/edit pages
  services/         Axios instance and blog REST functions
  styles/           Responsive global design system
  utils/            Word count, date, reading-time, video URL helpers
  App.jsx
  main.jsx
db.json             JSON Server database
```

## Notes
- The delete action asks for confirmation before calling the API.
- Only valid YouTube video IDs are embedded, using the privacy-enhanced `youtube-nocookie.com` host.
- The word limit is checked in the form before submission and again immediately before the API request.
- For a classroom mock backend, JSON Server is intentionally unauthenticated. Do not expose it publicly with real user data.
