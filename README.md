# trello-clone

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd) 
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup
```sh
bun install
```

## Development

### ⚠️ Important: Running the Full Application

This project requires both a **frontend** (Vite) and **backend** (Node server) to run simultaneously.

**Run both frontend and backend together (recommended):**
```sh
bun run dev:all
```

This will start:
- Frontend dev server (Vite) on the default port
- Backend API server (nodemon) watching for changes

### Running Services Individually

If you need to run them separately:

**Frontend only:**
```sh
bun dev
```

**Backend only:**
```sh
bun run server
```

## Production

### Type-Check, Compile and Minify for Production
```sh
bun run build
```

## Code Quality

### Lint with [ESLint](https://eslint.org/)
```sh
bun lint
```

### Format code with Prettier
```sh
bun run format
```
