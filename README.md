# Rift Tactics 3v3

A browser-based turn-based tactics prototype for two teams of three. Players draft champions and take turns on a grid. Next.js renders the client, and Socket.IO connects the players through a shared server.

[Source release v0.1.1](https://github.com/Ayaan-M-Khan/Rift-Tactics-3v3/releases/tag/v0.1.1) · [Package metadata](package.json)

## Run locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` to create or join a lobby. Use a current Node.js LTS release.

## Production

```sh
npm run build
npm start
```

The server accepts a `PORT` environment variable. Open [render.yaml](render.yaml) for the Render service configuration.
