import {
  MEAL_TIMES,
  OCCASIONS,
  type Aggregations,
  type Interview,
  type RankedItem,
} from './types'

function rankByCount(
  interviews: Interview[],
  pick: (i: Interview) => string[],
  topN = 10,
): RankedItem[] {
  const total = interviews.length || 1
  const counts = new Map<string, number>()
  for (const interview of interviews) {
    const seen = new Set<string>()
    for (const raw of pick(interview)) {
      const key = raw.toLowerCase().trim()
      if (!key || seen.has(key)) continue
      seen.add(key)
      counts.set(key, (counts.get(key) ?? 0) + 1)
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, topN)
}

export function aggregate(interviews: Interview[]): Aggregations {
  const total = interviews.length
  const denom = total || 1

  return {
    totalInterviews: total,
    toppings: rankByCount(interviews, (i) => i.tags.toppings.map((t) => t.name)),
    locations: rankByCount(interviews, (i) =>
      i.tags.locations.map((t) => t.name),
    ),
    mealTimes: MEAL_TIMES.map((time) => {
      const count = interviews.filter((i) =>
        i.tags.mealTimes.includes(time),
      ).length
      return {
        time,
        count,
        percentage: Math.round((count / denom) * 100),
      }
    }),
    occasions: OCCASIONS.map((occasion) => {
      const count = interviews.filter((i) =>
        i.tags.occasions.includes(occasion),
      ).length
      return {
        occasion,
        count,
        percentage: Math.round((count / denom) * 100),
      }
    }),
  }
}
