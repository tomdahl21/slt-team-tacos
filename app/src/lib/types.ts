export type MealTime = 'breakfast' | 'lunch' | 'dinner' | 'snack'
export const MEAL_TIMES: MealTime[] = ['breakfast', 'lunch', 'dinner', 'snack']

export type Occasion =
  | 'solo'
  | 'date'
  | 'family'
  | 'weekend'
  | 'work'
  | 'late-night'
export const OCCASIONS: Occasion[] = [
  'solo',
  'date',
  'family',
  'weekend',
  'work',
  'late-night',
]

export type QualityFlag = 'high' | 'medium' | 'low' | null

export interface Tag {
  name: string
  addedAt: string
}

export interface InterviewTags {
  toppings: Tag[]
  locations: Tag[]
  mealTimes: MealTime[]
  occasions: Occasion[]
}

export interface Interview {
  id: string
  createdAt: string
  updatedAt: string
  rawText: string
  tags: InterviewTags
  notes: string
  qualityFlag: QualityFlag
}

export interface RankedItem {
  name: string
  count: number
  percentage: number
}

export interface Aggregations {
  toppings: RankedItem[]
  locations: RankedItem[]
  mealTimes: { time: MealTime; count: number; percentage: number }[]
  occasions: { occasion: Occasion; count: number; percentage: number }[]
  totalInterviews: number
}
