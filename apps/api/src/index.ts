import { serve } from '@hono/node-server';
import { Hono } from 'hono';

const app = new Hono();

app.get('/', (c) => {
  return c.json({
    name: 'Qualifai API',
    status: 'ok'
  });
});

app.post('/chat/start', async (c) => {
  const body = await c.req.json().catch(() => ({}));

  return c.json({
    sessionId: crypto.randomUUID(),
    nextQuestion: 'What treatment are you interested in?',
    received: body
  });
});

serve(
  {
    fetch: app.fetch,
    port: 8787
  },
  (info) => {
    console.log(`Qualifai API running on http://localhost:${info.port}`);
  }
);

