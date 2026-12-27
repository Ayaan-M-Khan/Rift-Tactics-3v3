# Rift Tactics 3v3

A turn-based 3v3 tactics game for the browser: Next.js client and Socket.IO server in one Node process, TypeScript.

## Commands

Run from the root unless noted. These worked when this file was written, except where it says "not run" or "fails".

| What | Command | Notes |
|---|---|---|
| Install | `npm ci` |  |
| Run | `npm run dev` | `http://localhost:3000`, or set `PORT` |
| Lint | `npm run lint` | Passes with 10 warnings |
| Build | `npm run build` | Next app, then the server into `dist` |
| Run the build | `npm start` | Build first |

## Where things are

| Path | What it is |
|---|---|
| `server.ts` | Starts the source server in development and `dist/server.cjs` in production |
| `server/server.ts` | Next.js, Socket.IO and the port choice |
| `server/gameEngine.ts` | The game rules |
| `components/` | Lobby, draft, board and combat screens |
| `data/` | Champions, items, spells and map |
| `render.yaml` | Render hosting settings |

## Rules

- Render sets `NODE_ENV=production`, which makes npm skip dev dependencies. The build needs them, so keep `--include=dev` in `render.yaml`.
- `data/champions_generated.ts` is generated from `data/ddragon_champions.json` and is about 11,500 lines. Don't edit it by hand or read it whole.
- Keep `/healthz` working, because hosting uses it.
- There are no automated tests. Try a change with two browser sessions.
- `.env.example` lists `GEMINI_API_KEY`, but no code reads it. The game runs without any keys.
- The version is in `package.json`, and the README links to that release. Change both together, and only for a release.
