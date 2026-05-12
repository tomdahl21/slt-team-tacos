import type { Interview, MealTime, Occasion } from './types'

export type PersonaId =
  | 'purist'
  | 'stack'
  | 'smashcult'
  | 'adventurer'
  | 'comfort'

export type PersonaKey = PersonaId | 'mixed'

export interface Persona {
  id: PersonaId
  name: string
  shortName: string
  emoji: string
  tagline: string
  description: string
  badgeClass: string
  barClass: string
  dotClass: string
}

export const PERSONAS: Record<PersonaId, Persona> = {
  purist: {
    id: 'purist',
    name: 'The Purist',
    shortName: 'Purist',
    emoji: '🍔',
    tagline: 'Cheese. Pickle. Mustard. Done.',
    description: 'Trusts the classics. Clean, balanced, no fuss.',
    badgeClass: 'bg-cream-deep text-char border-char',
    barClass: 'bg-cream-deep',
    dotClass: 'bg-cream-deep border-char',
  },
  stack: {
    id: 'stack',
    name: 'The Stack Lord',
    shortName: 'Stack Lord',
    emoji: '🥩',
    tagline: 'More patty. More bacon. More me.',
    description: 'Triple-decker, bacon-mandatory, the bigger the better.',
    badgeClass: 'bg-honey text-cream border-char',
    barClass: 'bg-honey',
    dotClass: 'bg-honey border-char',
  },
  smashcult: {
    id: 'smashcult',
    name: 'The Smash Cult',
    shortName: 'Smash Cult',
    emoji: '🔥',
    tagline: 'Thin. Crispy. Holy.',
    description: 'Lives for char and lace edges. Solo, intense, devotional.',
    badgeClass: 'bg-char text-mustard border-char',
    barClass: 'bg-char',
    dotClass: 'bg-char border-char',
  },
  adventurer: {
    id: 'adventurer',
    name: 'The Adventurer',
    shortName: 'Adventurer',
    emoji: '🌶️',
    tagline: 'Every burger is a new country.',
    description: 'Hot honey, kimchi, gochujang — first in on trends.',
    badgeClass: 'bg-pickle text-char border-char',
    barClass: 'bg-pickle',
    dotClass: 'bg-pickle border-char',
  },
  comfort: {
    id: 'comfort',
    name: 'The Comfort Seeker',
    shortName: 'Comfort',
    emoji: '🥰',
    tagline: 'Sunday burgers, every day.',
    description: 'Diner soul, family table, caramelized onions.',
    badgeClass: 'bg-mustard text-char border-char',
    barClass: 'bg-mustard',
    dotClass: 'bg-mustard border-char',
  },
}

export const MIXED_BADGE_CLASS =
  'bg-white text-char/60 border-char/30'
export const MIXED_BAR_CLASS = 'bg-char/10'
export const MIXED_DOT_CLASS = 'bg-cream-deep border-char/30'

export const PERSONA_ORDER: PersonaId[] = [
  'purist',
  'stack',
  'smashcult',
  'adventurer',
  'comfort',
]

type ScoreMap = Partial<Record<PersonaId, number>>

const TOPPING_RULES: Array<{ keyword: string; score: ScoreMap }> = [
  { keyword: 'bacon', score: { stack: 3 } },
  { keyword: 'double', score: { stack: 3 } },
  { keyword: 'triple', score: { stack: 4 } },
  { keyword: 'cheese', score: { purist: 1, stack: 1, comfort: 1 } },
  { keyword: 'american', score: { purist: 1, comfort: 1 } },
  { keyword: 'cheddar', score: { purist: 1, comfort: 1 } },
  { keyword: 'lettuce', score: { purist: 2 } },
  { keyword: 'tomato', score: { purist: 2 } },
  { keyword: 'pickle', score: { purist: 2 } },
  { keyword: 'mustard', score: { purist: 2 } },
  { keyword: 'ketchup', score: { purist: 1, comfort: 1 } },
  { keyword: 'mayo', score: { purist: 1 } },
  { keyword: 'spicy mayo', score: { adventurer: 2 } },
  { keyword: 'aioli', score: { adventurer: 1 } },
  { keyword: 'caramelized', score: { comfort: 3 } },
  { keyword: 'grilled onion', score: { comfort: 2 } },
  { keyword: 'onion', score: { purist: 1, comfort: 1 } },
  { keyword: 'jalapeñ', score: { adventurer: 3 } },
  { keyword: 'jalapen', score: { adventurer: 3 } },
  { keyword: 'hot honey', score: { adventurer: 4 } },
  { keyword: 'kimchi', score: { adventurer: 4 } },
  { keyword: 'gochujang', score: { adventurer: 4 } },
  { keyword: 'bulgogi', score: { adventurer: 4 } },
  { keyword: 'miso', score: { adventurer: 3 } },
  { keyword: 'sriracha', score: { adventurer: 2 } },
  { keyword: 'hot sauce', score: { adventurer: 2 } },
  { keyword: 'avocado', score: { adventurer: 2 } },
  { keyword: 'guacamole', score: { adventurer: 2 } },
  { keyword: 'truffle', score: { adventurer: 3 } },
  { keyword: 'fried egg', score: { stack: 2, adventurer: 1 } },
  { keyword: 'egg', score: { stack: 1, adventurer: 1 } },
  { keyword: 'mushroom', score: { adventurer: 1, comfort: 1 } },
  { keyword: 'bbq', score: { stack: 2, comfort: 1 } },
  { keyword: 'plant', score: { adventurer: 2 } },
  { keyword: 'beyond', score: { adventurer: 2 } },
  { keyword: 'impossible', score: { adventurer: 2 } },
]

const LOCATION_RULES: Array<{ keyword: string; score: ScoreMap }> = [
  { keyword: 'home', score: { comfort: 3 } },
  { keyword: 'mcdonald', score: { comfort: 1, purist: 1 } },
  { keyword: 'burger king', score: { stack: 1 } },
  { keyword: 'five guys', score: { stack: 2 } },
  { keyword: 'wendy', score: { stack: 1 } },
  { keyword: 'shake shack', score: { adventurer: 1, smashcult: 1 } },
  { keyword: 'in-n-out', score: { purist: 2 } },
  { keyword: 'diner', score: { comfort: 3, purist: 1 } },
  { keyword: 'family restaurant', score: { comfort: 3 } },
  { keyword: 'drive-thru', score: { smashcult: 1, stack: 1 } },
  { keyword: 'drive thru', score: { smashcult: 1, stack: 1 } },
  { keyword: 'family-owned', score: { comfort: 3 } },
  { keyword: 'fast food', score: { stack: 1 } },
  { keyword: 'pub', score: { stack: 1, adventurer: 1 } },
  { keyword: 'gastropub', score: { adventurer: 2 } },
  { keyword: 'local', score: { adventurer: 1, comfort: 1 } },
  { keyword: 'smash', score: { smashcult: 4 } },
  { keyword: 'food truck', score: { adventurer: 2 } },
  { keyword: 'gourmet', score: { adventurer: 2 } },
  { keyword: 'fine dining', score: { adventurer: 2 } },
  { keyword: 'craft', score: { adventurer: 2, smashcult: 1 } },
]

const MEAL_TIME_RULES: Partial<Record<MealTime, ScoreMap>> = {
  breakfast: { stack: 1 },
  lunch: { purist: 1 },
  dinner: { comfort: 2, stack: 1 },
  snack: { smashcult: 2 },
}

const OCCASION_RULES: Partial<Record<Occasion, ScoreMap>> = {
  solo: { smashcult: 2 },
  date: { adventurer: 2 },
  family: { comfort: 4 },
  weekend: { comfort: 1 },
  work: { purist: 2 },
  'late-night': { smashcult: 3 },
}

function emptyScores(): Record<PersonaId, number> {
  return { purist: 0, stack: 0, smashcult: 0, adventurer: 0, comfort: 0 }
}

function apply(scores: Record<PersonaId, number>, partial: ScoreMap) {
  for (const [pid, val] of Object.entries(partial)) {
    scores[pid as PersonaId] += val
  }
}

export interface PersonaClassification {
  personaId: PersonaKey
  scores: Record<PersonaId, number>
  total: number
  confidence: number
}

export function classifyInterview(interview: Interview): PersonaClassification {
  const scores = emptyScores()

  for (const t of interview.tags.toppings) {
    const name = t.name.toLowerCase()
    for (const rule of TOPPING_RULES) {
      if (name.includes(rule.keyword)) apply(scores, rule.score)
    }
  }

  for (const l of interview.tags.locations) {
    const name = l.name.toLowerCase()
    for (const rule of LOCATION_RULES) {
      if (name.includes(rule.keyword)) apply(scores, rule.score)
    }
  }

  for (const m of interview.tags.mealTimes) {
    const rule = MEAL_TIME_RULES[m]
    if (rule) apply(scores, rule)
  }

  for (const o of interview.tags.occasions) {
    const rule = OCCASION_RULES[o]
    if (rule) apply(scores, rule)
  }

  const total = Object.values(scores).reduce((a, b) => a + b, 0)

  if (total === 0) {
    return { personaId: 'mixed', scores, total: 0, confidence: 0 }
  }

  let top: PersonaId = PERSONA_ORDER[0]
  let topScore = -1
  for (const id of PERSONA_ORDER) {
    if (scores[id] > topScore) {
      topScore = scores[id]
      top = id
    }
  }

  return {
    personaId: top,
    scores,
    total,
    confidence: topScore / total,
  }
}

export interface PersonaMixRow {
  persona: Persona | null
  id: PersonaKey
  count: number
  pct: number
}

export function personaMix(interviews: Interview[]): PersonaMixRow[] {
  const counts: Record<PersonaKey, number> = {
    purist: 0,
    stack: 0,
    smashcult: 0,
    adventurer: 0,
    comfort: 0,
    mixed: 0,
  }

  for (const i of interviews) {
    const c = classifyInterview(i)
    counts[c.personaId] += 1
  }

  const total = interviews.length || 1
  const rows: PersonaMixRow[] = PERSONA_ORDER.map((id) => ({
    persona: PERSONAS[id],
    id,
    count: counts[id],
    pct: Math.round((counts[id] / total) * 100),
  }))
  if (counts.mixed > 0) {
    rows.push({
      persona: null,
      id: 'mixed',
      count: counts.mixed,
      pct: Math.round((counts.mixed / total) * 100),
    })
  }
  return rows.sort((a, b) => b.count - a.count)
}
