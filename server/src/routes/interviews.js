import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../db.js';

export const interviewsRouter = Router();

// List all interviews
interviewsRouter.get('/', (req, res) => {
  const rows = db.prepare(`
    SELECT id, created_at, updated_at, raw_text, tags, notes, quality_flag
    FROM interviews
    ORDER BY created_at DESC
  `).all();

  const interviews = rows.map(row => ({
    ...row,
    tags: JSON.parse(row.tags),
  }));

  res.json(interviews);
});

// Get single interview
interviewsRouter.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM interviews WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Interview not found' });

  res.json({ ...row, tags: JSON.parse(row.tags) });
});

// Create interview
interviewsRouter.post('/', (req, res) => {
  const { rawText, tags, notes } = req.body;

  if (!rawText || !rawText.trim()) {
    return res.status(400).json({ error: 'rawText is required' });
  }

  const parsedTags = tags || { toppings: [], locations: [], mealTimes: [], occasions: [] };
  const hasToppings = parsedTags.toppings && parsedTags.toppings.length > 0;
  const hasLocations = parsedTags.locations && parsedTags.locations.length > 0;

  if (!hasToppings && !hasLocations) {
    return res.status(400).json({ error: 'At least one topping or location is required' });
  }

  const id = uuidv4();
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO interviews (id, created_at, updated_at, raw_text, tags, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, now, now, rawText.trim(), JSON.stringify(parsedTags), notes || null);

  const created = db.prepare('SELECT * FROM interviews WHERE id = ?').get(id);
  res.status(201).json({ ...created, tags: JSON.parse(created.tags) });
});

// Update interview
interviewsRouter.patch('/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM interviews WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Interview not found' });

  const { rawText, tags, notes } = req.body;
  const now = new Date().toISOString();

  const updatedRawText = rawText !== undefined ? rawText.trim() : existing.raw_text;
  const updatedTags = tags !== undefined ? JSON.stringify(tags) : existing.tags;
  const updatedNotes = notes !== undefined ? notes : existing.notes;

  db.prepare(`
    UPDATE interviews
    SET raw_text = ?, tags = ?, notes = ?, updated_at = ?
    WHERE id = ?
  `).run(updatedRawText, updatedTags, updatedNotes, now, req.params.id);

  const updated = db.prepare('SELECT * FROM interviews WHERE id = ?').get(req.params.id);
  res.json({ ...updated, tags: JSON.parse(updated.tags) });
});

// Delete interview
interviewsRouter.delete('/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM interviews WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Interview not found' });

  db.prepare('DELETE FROM interviews WHERE id = ?').run(req.params.id);
  res.status(204).send();
});

// Get all unique tag values (for autocomplete)
interviewsRouter.get('/meta/tags', (req, res) => {
  const rows = db.prepare('SELECT tags FROM interviews').all();

  const allToppings = new Set();
  const allLocations = new Set();

  for (const row of rows) {
    const tags = JSON.parse(row.tags);
    if (tags.toppings) tags.toppings.forEach(t => allToppings.add(t.name));
    if (tags.locations) tags.locations.forEach(l => allLocations.add(l.name));
  }

  res.json({
    toppings: [...allToppings].sort(),
    locations: [...allLocations].sort(),
  });
});
