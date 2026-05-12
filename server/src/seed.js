import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { v4 as uuidv4 } from 'uuid';
import db from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const jsonPath = join(__dirname, '..', '..', 'burger_interviews_database.json');
const raw = JSON.parse(readFileSync(jsonPath, 'utf-8'));

// Normalize meal time strings to checkbox values
function normalizeMealTimes(mealTimes) {
  const result = [];
  for (const mt of mealTimes) {
    const lower = mt.toLowerCase();
    if (lower.includes('breakfast')) result.push('breakfast');
    if (lower.includes('lunch')) result.push('lunch');
    if (lower.includes('dinner') || lower.includes('evening')) result.push('dinner');
    if (lower.includes('snack') || lower.includes('late-night') || lower.includes('late night')) result.push('snack');
    // Keep original if no match, but cleaned up
    if (!lower.includes('breakfast') && !lower.includes('lunch') && !lower.includes('dinner') && !lower.includes('evening') && !lower.includes('snack') && !lower.includes('late')) {
      result.push(mt.trim().toLowerCase());
    }
  }
  return [...new Set(result)];
}

// Normalize occasion/context strings
function normalizeOccasions(contexts) {
  const result = [];
  for (const ctx of contexts) {
    const lower = ctx.toLowerCase();
    if (lower.includes('solo') || lower.includes('alone')) result.push('solo');
    if (lower.includes('date')) result.push('date');
    if (lower.includes('family')) result.push('family');
    if (lower.includes('weekend')) result.push('weekend');
    if (lower.includes('work') || lower.includes('office')) result.push('work');
    if (lower.includes('late-night') || lower.includes('late night')) result.push('late-night');
    // Keep original if no standard match
    if (!['solo', 'alone', 'date', 'family', 'weekend', 'work', 'office', 'late-night', 'late night'].some(k => lower.includes(k))) {
      result.push(ctx.trim().toLowerCase());
    }
  }
  return [...new Set(result)];
}

const insert = db.prepare(`
  INSERT OR IGNORE INTO interviews (id, created_at, updated_at, raw_text, tags, notes)
  VALUES (?, ?, ?, ?, ?, ?)
`);

const insertMany = db.transaction((interviews) => {
  let count = 0;
  for (const interview of interviews) {
    const now = new Date().toISOString();
    const toppings = (interview.toppings?.liked || []).map(name => ({
      name,
      addedAt: now,
    }));

    const locations = (interview.locations || []).map(loc => ({
      name: loc.type || loc.details || 'unknown',
      addedAt: now,
    }));

    const mealTimes = normalizeMealTimes(interview.meal_times || []);
    const occasions = normalizeOccasions(interview.context || []);

    const tags = { toppings, locations, mealTimes, occasions };
    const id = uuidv4();
    const createdAt = interview.date ? new Date(interview.date).toISOString() : now;

    insert.run(
      id,
      createdAt,
      now,
      interview.transcript || '',
      JSON.stringify(tags),
      interview.research_notes || null
    );
    count++;
  }
  return count;
});

const count = insertMany(raw.database);
console.log(`Seeded ${count} interviews into the database.`);
