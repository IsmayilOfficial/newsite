import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';

interface SavedMessage {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
  read: boolean;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use(express.json({ limit: '64kb' }));

// In-memory store for visitor messages during the server session
const messagesStore: SavedMessage[] = [];

app.get('/api/messages', (_req: Request, res: Response): void => {
  const ordered = [...messagesStore].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  res.json({ messages: ordered });
});

app.post('/api/messages', (req: Request, res: Response): void => {
  const body = req.body as Partial<Record<string, unknown>>;
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const topic = typeof body.topic === 'string' ? body.topic.trim() : 'General Inquiry';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    res.status(400).json({ error: 'Please enter a valid name (2–100 characters).' });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (message.length < 5 || message.length > 2000) {
    res.status(400).json({ error: 'Please enter a message (5–2000 characters).' });
    return;
  }

  const entry: SavedMessage = {
    id: crypto.randomUUID(),
    name,
    email,
    topic: topic.slice(0, 80) || 'General Inquiry',
    message,
    createdAt: new Date().toISOString(),
    read: false,
  };

  messagesStore.unshift(entry);
  res.status(201).json({ message: entry });
});

app.patch('/api/messages/:id', (req: Request, res: Response): void => {
  const id = req.params.id;
  const idx = messagesStore.findIndex((item) => item.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Message not found.' });
    return;
  }
  const body = req.body as { read?: unknown };
  if (typeof body.read === 'boolean') {
    messagesStore[idx] = { ...messagesStore[idx], read: body.read };
  }
  res.json({ message: messagesStore[idx] });
});

app.delete('/api/messages/:id', (req: Request, res: Response): void => {
  const id = req.params.id;
  const idx = messagesStore.findIndex((item) => item.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Message not found.' });
    return;
  }
  messagesStore.splice(idx, 1);
  res.json({ deleted: true });
});

async function startServer(): Promise<void> {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
