// browser.ts - starts the built app and opens it in the Chrome that is installed on this computer.
// Used by browser-check.ts and by the diagrams.

import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';
import type { Browser } from 'playwright-core';
import { preview } from 'vite';

export async function openBrowser(): Promise<Browser> {
  const paths = ['/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium'];
  const executablePath = process.env.CHROME_PATH ?? paths.find((path) => existsSync(path));
  if (executablePath === undefined) throw new Error('Chrome was not found. Set CHROME_PATH to its location.');
  return chromium.launch({ executablePath });
}

/** Serves dist/ on this computer only. Run "npm run build" first. */
export async function serveApp() {
  if (!existsSync('dist/index.html')) throw new Error('There is no build yet. Run "npm run build" first.');
  const server = await preview({ preview: { port: 4190, strictPort: true, host: '127.0.0.1' }, logLevel: 'error' });
  return { url: 'http://127.0.0.1:4190/', close: () => server.close() };
}
