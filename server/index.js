const express = require('express');
const cors = require('cors');
const { cloneItems } = require('./data');

const app = express();
const PORT = 4000;
const AUTH_TOKEN = 'frontend-demo-token';

app.use(cors());
app.use(express.json());

let items = cloneItems();
let nextId = items.reduce((max, item) => Math.max(max, item.id), 0) + 1;

function validateItemPayload(payload) {
  const { title, status, priority, assignee, dueDate } = payload;

  if (!title || typeof title !== 'string') {
    return 'title is required and must be a string';
  }

  if (!status || !['todo', 'in-progress', 'done'].includes(status)) {
    return 'status must be one of: todo, in-progress, done';
  }

  if (!priority || !['low', 'medium', 'high'].includes(priority)) {
    return 'priority must be one of: low, medium, high';
  }

  if (!assignee || typeof assignee !== 'string') {
    return 'assignee is required and must be a string';
  }

  if (!dueDate || typeof dueDate !== 'string') {
    return 'dueDate is required and must be a string';
  }

  return null;
}

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.replace('Bearer ', '');

  if (token !== AUTH_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
}

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body || {};

  if (email === 'danielle@example.com' && password === 'password123') {
    return res.json({
      token: AUTH_TOKEN,
      user: {
        name: 'Danielle Candidate',
        email
      }
    });
  }

  return res.status(401).json({ error: 'Invalid credentials' });
});

app.get('/api/items', (_req, res) => {
  res.json(items);
});

app.post('/api/items', requireAuth, (req, res) => {
  const error = validateItemPayload(req.body || {});
  if (error) {
    return res.status(400).json({ error });
  }

  const newItem = {
    id: nextId++,
    title: req.body.title,
    status: req.body.status,
    priority: req.body.priority,
    assignee: req.body.assignee,
    dueDate: req.body.dueDate
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

app.put('/api/items/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }

  const error = validateItemPayload(req.body || {});
  if (error) {
    return res.status(400).json({ error });
  }

  items[index] = {
    id,
    title: req.body.title,
    status: req.body.status,
    priority: req.body.priority,
    assignee: req.body.assignee,
    dueDate: req.body.dueDate
  };

  res.json(items[index]);
});

app.delete('/api/items/:id', requireAuth, (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }

  const deleted = items[index];
  items.splice(index, 1);
  res.json(deleted);
});

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});
