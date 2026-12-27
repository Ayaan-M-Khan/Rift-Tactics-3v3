import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const projectDir = path.dirname(fileURLToPath(import.meta.url));
const production = process.env.NODE_ENV === 'production' || process.env.npm_lifecycle_event === 'start';

async function main() {
  if (production) {
    Object.assign(process.env, { NODE_ENV: 'production' });
    const bundle = path.join(projectDir, 'dist', 'server.cjs');
    await import(pathToFileURL(bundle).href);
  } else {
    await import('./server/server');
  }
}

main().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
