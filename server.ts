import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/geso-ai', async (req, res) => {
    try {
      const { prompt, osContext } = req.body ?? {};
      if (typeof prompt !== 'string' || !prompt.trim()) {
        res.status(400).json({ error: 'Prompt is required.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(503).json({
          error:
            'GEMINI_API_KEY is not configured. Add it in Settings > Secrets to enable Geso AI.',
        });
        return;
      }

      const contextSummary = osContext
        ? `Current Neon Horizon OS state: Track playing=${Boolean(osContext.isPlaying)}, Sector 7 temp=${String(osContext.temp ?? '22°C')}, SlogPay=${String(osContext.balance ?? '$4,898')}, Alarm=${String(osContext.alarm ?? '07:30')}.`
        : '';

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt.trim(),
        config: {
          systemInstruction:
            `You are Geso AI, the concise built-in assistant for Neon Horizon OS on iPhone 13. Keep replies crisp (2-4 short sentences max), helpful, and directly grounded in the user's request. ${contextSummary}`.trim(),
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'Empty response returned from Gemini API.' });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to reach Geso AI service.';
      console.error('Geso AI error:', err);
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Neon Horizon OS server listening on http://0.0.0.0:${port}`);
  });
}

void startServer();
