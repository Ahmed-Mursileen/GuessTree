import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './ui/App.tsx';
import { NODE_FONT } from './ui/text.ts';
import './index.css';

// The tree measures its text, so wait until the bundled font is ready.
document.fonts.load(NODE_FONT).finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
