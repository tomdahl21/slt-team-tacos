import seed from '../seed.json'
import type { Interview, MealTime, Occasion } from './types'

const KEY = 'burger-interviews-v1'
const SEEDED_KEY = 'burger-interviews-seeded'

function uuid(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36)
}

function mapMealTime(v: string): MealTime | null {
  const s = v.toLowerCase()
  if (s.includes('breakfast')) return 'breakfast'
  if (s.includes('lunch')) return 'lunch'
  if (s.includes('dinner') || s.includes('evening')) return 'dinner'
  if (s.includes('snack') || s.includes('late')) return 'snack'
  return null
}

function mapOccasion(v: string): Occasion | null {
  const s = v.toLowerCase()
  if (s.includes('solo') || s.includes('alone')) return 'solo'
  if (s.includes('date') || s.includes('romantic')) return 'date'
  if (s.includes('family')) return 'family'
  if (s.includes('weekend')) return 'weekend'
  if (s.includes('work') || s.includes('office')) return 'work'
  if (s.includes('late')) return 'late-night'
  return null
}

function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr))
}

interface SeedRow {
  interview_id?: string
  date?: string
  transcript?: string
  toppings?: { liked?: string[] }
  locations?: { type?: string }[]
  meal_times?: string[]
  context?: string[]
  primary_meal_occasion?: string
  primary_context?: string
  research_notes?: string
  quality_rating?: string
}

function buildSeedInterviews(): Interview[] {
  const rows = (seed as { database: SeedRow[] }).database
  return rows.map((r) => {
    const ts = r.date ? new Date(r.date).toISOString() : new Date().toISOString()
    const toppings = (r.toppings?.liked ?? []).map((name) => ({
      name: name.toLowerCase().trim(),
      addedAt: ts,
    }))
    const locations = (r.locations ?? [])
      .map((l) => l.type?.trim())
      .filter((v): v is string => !!v)
      .map((name) => ({ name, addedAt: ts }))
    const mealTimes = unique(
      (r.meal_times ?? [])
        .map(mapMealTime)
        .filter((v): v is MealTime => v !== null),
    )
    const occasions = unique(
      (r.context ?? [])
        .map(mapOccasion)
        .filter((v): v is Occasion => v !== null),
    )
    const qualityFlag =
      r.quality_rating === 'high' ||
      r.quality_rating === 'medium' ||
      r.quality_rating === 'low'
        ? r.quality_rating
        : null

    const noteParts: string[] = []
    if (r.primary_context) noteParts.push(`Primary context: ${r.primary_context}`)
    if (r.primary_meal_occasion)
      noteParts.push(`Primary occasion: ${r.primary_meal_occasion}`)
    if (r.research_notes) noteParts.push(r.research_notes)

    return {
      id: uuid(),
      createdAt: ts,
      updatedAt: ts,
      rawText: r.transcript ?? '',
      tags: { toppings, locations, mealTimes, occasions },
      notes: noteParts.join('\n\n'),
      qualityFlag,
    }
  })
}

export function loadInterviews(): Interview[] {
  const raw = localStorage.getItem(KEY)
  if (raw) {
    try {
      return JSON.parse(raw) as Interview[]
    } catch {
      // fall through to seed
    }
  }
  const seeded = buildSeedInterviews()
  localStorage.setItem(KEY, JSON.stringify(seeded))
  localStorage.setItem(SEEDED_KEY, '1')
  return seeded
}

export function saveInterviews(interviews: Interview[]): void {
  localStorage.setItem(KEY, JSON.stringify(interviews))
}

export function resetToSeed(): Interview[] {
  const seeded = buildSeedInterviews()
  localStorage.setItem(KEY, JSON.stringify(seeded))
  localStorage.setItem(SEEDED_KEY, '1')
  return seeded
}

export function newInterviewId(): string {
  return uuid()
}
