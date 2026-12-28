import express from 'express';
import type { Request, Response } from 'express';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const handleIndex = (_req: Request, res: Response): void => {
  res.status(200).type('text/html; charset=utf-8').send('Heloo ');
};

const handleAbout = (_req: Request, res: Response): void => {
  res.status(200).type('text/html; charset=utf-8').send('');
};

app.get('/', handleIndex);
app.get('/index.php', handleIndex);
app.get('/about', handleAbout);
app.get('/about.php', handleAbout);

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
