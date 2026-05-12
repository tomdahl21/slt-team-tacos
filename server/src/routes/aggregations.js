import { Router } from 'express';
import db from '../db.js';

export const aggregationsRouter = Router();

aggregationsRouter.get('/', (req, res) => {
  const rows = db.prepare('SELECT tags FROM interviews').all();
  const totalInterviews = rows.length;

  const toppingCounts = {};
  const locationCounts = {};
  const mealTimeCounts = {};
  const occasionCounts = {};

  for (const row of rows) {
    const tags = JSON.parse(row.tags);

    if (tags.toppings) {
      for (const t of tags.toppings) {
        const name = t.name.toLowerCase();
        toppingCounts[name] = (toppingCounts[name] || 0) + 1;
      }
    }

    if (tags.locations) {
      for (const l of tags.locations) {
        const name = l.name.toLowerCase();
        locationCounts[name] = (locationCounts[name] || 0) + 1;
      }
    }

    if (tags.mealTimes) {
      for (const m of tags.mealTimes) {
        mealTimeCounts[m] = (mealTimeCounts[m] || 0) + 1;
      }
    }

    if (tags.occasions) {
      for (const o of tags.occasions) {
        occasionCounts[o] = (occasionCounts[o] || 0) + 1;
      }
    }
  }

  const toRankedList = (counts, key = 'name') =>
    Object.entries(counts)
      .map(([name, count]) => ({
        [key]: name,
        count,
        percentage: totalInterviews > 0 ? Math.round((count / totalInterviews) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

  res.json({
    totalInterviews,
    toppings: toRankedList(toppingCounts),
    locations: toRankedList(locationCounts),
    mealTimes: toRankedList(mealTimeCounts, 'time'),
    occasions: toRankedList(occasionCounts, 'occasion'),
  });
});
