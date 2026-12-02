import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AgentApiError, AgentWorkspaceStore, runAgentTurn } from './server/agentEngine.ts';
import type { AgentSkill } from './src/types/agent.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const workspaceStore = new AgentWorkspaceStore();

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/workspace', (_req, res) => {
  res.json(workspaceStore.getSnapshot());
});

app.post('/api/workspace/ideas', (req, res) => {
  const { title, domain, tech, useCase, summary } = req.body ?? {};
  if (typeof title !== 'string' || !title.trim()) {
    res.status(400).json({ error: 'Project title is required.' });
    return;
  }
  workspaceStore.saveIdea({
    title,
    domain: typeof domain === 'string' ? domain : 'General',
    tech: typeof tech === 'string' ? tech : 'React, TypeScript',
    useCase: typeof useCase === 'string' ? useCase : 'Students',
    summary: typeof summary === 'string' ? summary : '',
  });
  res.status(201).json(workspaceStore.getSnapshot());
});

app.delete('/api/workspace/ideas/:id', (req, res) => {
  const removed = workspaceStore.deleteIdea(req.params.id);
  if (!removed) {
    res.status(404).json({ error: 'Saved idea not found.' });
    return;
  }
  res.json(workspaceStore.getSnapshot());
});

app.post('/api/workspace/tasks', (req, res) => {
  const { title, dueTime, priority } = req.body ?? {};
  if (typeof title !== 'string' || !title.trim()) {
    res.status(400).json({ error: 'Task title is required.' });
    return;
  }
  const normalizedPriority = priority === 'high' || priority === 'low' ? priority : 'medium';
  workspaceStore.addTask(title, typeof dueTime === 'string' ? dueTime : undefined, normalizedPriority);
  res.status(201).json(workspaceStore.getSnapshot());
});

app.patch('/api/workspace/tasks/:id', (req, res) => {
  const updated = workspaceStore.toggleTask(req.params.id);
  if (!updated) {
    res.status(404).json({ error: 'Task not found.' });
    return;
  }
  res.json(workspaceStore.getSnapshot());
});

app.delete('/api/workspace/tasks/:id', (req, res) => {
  const removed = workspaceStore.deleteTask(req.params.id);
  if (!removed) {
    res.status(404).json({ error: 'Task not found.' });
    return;
  }
  res.json(workspaceStore.getSnapshot());
});

app.post('/api/workspace/notes', (req, res) => {
  const { title, body, category } = req.body ?? {};
  if (typeof title !== 'string' || !title.trim()) {
    res.status(400).json({ error: 'Note title is required.' });
    return;
  }
  workspaceStore.addNote(
    title,
    typeof body === 'string' ? body : '',
    typeof category === 'string' ? category : 'General'
  );
  res.status(201).json(workspaceStore.getSnapshot());
});

app.delete('/api/workspace/notes/:id', (req, res) => {
  const removed = workspaceStore.deleteNote(req.params.id);
  if (!removed) {
    res.status(404).json({ error: 'Note not found.' });
    return;
  }
  res.json(workspaceStore.getSnapshot());
});

app.patch('/api/workspace/device', (req, res) => {
  workspaceStore.updateDevice(req.body ?? {});
  res.json(workspaceStore.getSnapshot());
});

app.post('/api/agent/chat', async (req, res) => {
  const { message, history, enabledSkillIds, customSkills } = req.body ?? {};
  if (typeof message !== 'string' || !message.trim()) {
    res.status(400).json({ error: 'A message is required.' });
    return;
  }

  try {
    const safeHistory = Array.isArray(history)
      ? history.filter(
          (item): item is { role: 'user' | 'assistant'; content: string } =>
            item &&
            (item.role === 'user' || item.role === 'assistant') &&
            typeof item.content === 'string'
        )
      : [];

    const safeSkillIds = Array.isArray(enabledSkillIds)
      ? enabledSkillIds.filter((id): id is string => typeof id === 'string')
      : [];

    const safeCustomSkills = Array.isArray(customSkills) ? (customSkills as AgentSkill[]) : [];

    const result = await runAgentTurn(workspaceStore, {
      message: message.trim(),
      history: safeHistory,
      enabledSkillIds: safeSkillIds,
      customSkills: safeCustomSkills,
    });

    res.json(result);
  } catch (err) {
    if (err instanceof AgentApiError) {
      res.status(err.statusCode).json({ error: err.message });
      return;
    }

    const rawMessage = err instanceof Error ? err.message : 'Unexpected agent error.';
    let cleanMessage = rawMessage;
    try {
      const parsed = JSON.parse(rawMessage) as { error?: { message?: string } };
      if (parsed?.error?.message) {
        cleanMessage = parsed.error.message;
      }
    } catch {
      // Keep original string if not JSON
    }

    const lower = cleanMessage.toLowerCase();
    if (
      lower.includes('api_key_invalid') ||
      lower.includes('permission_denied') ||
      lower.includes('403') ||
      lower.includes('401')
    ) {
      res.status(401).json({
        error: 'Gemini API key is missing or invalid. Please check your key in Settings > Secrets.',
      });
      return;
    }
    if (lower.includes('resource_exhausted') || lower.includes('429')) {
      res.status(429).json({
        error: 'Gemini API quota exceeded. Please check your plan or billing in Settings > Secrets.',
      });
      return;
    }
    if (lower.includes('503') || lower.includes('unavailable') || lower.includes('high demand')) {
      res.status(503).json({
        error: 'Gemini is temporarily experiencing high demand. Please retry your message in a few seconds.',
      });
      return;
    }
    res.status(500).json({ error: cleanMessage });
  }
});

async function startServer() {
  const port = Number(process.env.PORT || 3000);
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`IdeaBridge · Radhima AI running at http://0.0.0.0:${port}`);
  });
}

startServer();
