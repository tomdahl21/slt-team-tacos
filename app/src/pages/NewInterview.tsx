import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { TagInput } from '../components/TagInput'
import {
  MEAL_TIMES,
  OCCASIONS,
  type MealTime,
  type Occasion,
} from '../lib/types'
import { useInterviews } from '../lib/useInterviews'

export function NewInterview() {
  const navigate = useNavigate()
  const { interviews, createInterview } = useInterviews()

  const [rawText, setRawText] = useState('')
  const [toppings, setToppings] = useState<string[]>([])
  const [locations, setLocations] = useState<string[]>([])
  const [mealTimes, setMealTimes] = useState<MealTime[]>([])
  const [occasions, setOccasions] = useState<Occasion[]>([])
  const [notes, setNotes] = useState('')
  const [error, setError] = useState<string | null>(null)

  const toppingSuggestions = useMemo(() => {
    const set = new Set<string>()
    for (const i of interviews) for (const t of i.tags.toppings) set.add(t.name)
    return Array.from(set).sort()
  }, [interviews])

  const locationSuggestions = useMemo(() => {
    const set = new Set<string>()
    for (const i of interviews) for (const l of i.tags.locations) set.add(l.name)
    return Array.from(set).sort()
  }, [interviews])

  const toggle = <T,>(arr: T[], value: T): T[] =>
    arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]

  const onSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (toppings.length === 0 && locations.length === 0) {
      setError('Add at least one topping or location before saving.')
      return
    }
    const now = new Date().toISOString()
    const created = createInterview({
      rawText: rawText.trim(),
      tags: {
        toppings: toppings.map((name) => ({ name, addedAt: now })),
        locations: locations.map((name) => ({ name, addedAt: now })),
        mealTimes,
        occasions,
      },
      notes: notes.trim(),
    })
    navigate(`/interviews/${created.id}`)
  }

  return (
    <form onSubmit={onSave} className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="font-data text-[10px] uppercase tracking-[0.25em] text-char/50">
            Step 1 · capture the raw
          </div>
          <h1 className="font-display text-5xl text-char leading-none mt-1">
            NEW INTERVIEW.
          </h1>
          <p className="font-data text-sm text-char/60 mt-2">
            Paste the transcript on the left. Tag the structured truth on the right.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/interviews"
            className="px-3 py-2 rounded-md text-sm font-semibold text-char/70 hover:bg-cream-deep transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="rounded-md bg-char hover:bg-honey text-cream hover:text-char text-sm font-bold uppercase tracking-wide px-4 py-2 transition-colors"
          >
            Save interview
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border-2 border-honey bg-mustard-soft text-char text-sm font-semibold px-3 py-2">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <label className="block font-data text-[11px] uppercase tracking-widest text-char/60 mb-1.5">
            Raw interview text
          </label>
          <textarea
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Paste the transcript or interview notes here…"
            className="w-full h-[480px] rounded-lg border-2 border-char bg-white px-3 py-2 text-sm font-mono focus:outline-none focus:ring-4 focus:ring-mustard"
          />
        </div>

        <div className="lg:col-span-2 space-y-5">
          <TagInput
            label="Toppings"
            placeholder="e.g. bacon, cheese, pickles"
            values={toppings}
            suggestions={toppingSuggestions}
            onChange={setToppings}
          />
          <TagInput
            label="Locations"
            placeholder="e.g. home, McDonald's, local diner"
            values={locations}
            suggestions={locationSuggestions}
            onChange={setLocations}
          />

          <fieldset>
            <legend className="block font-data text-[11px] uppercase tracking-widest text-char/60 mb-1.5">
              Meal times
            </legend>
            <div className="flex flex-wrap gap-2">
              {MEAL_TIMES.map((m) => {
                const active = mealTimes.includes(m)
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMealTimes(toggle(mealTimes, m))}
                    className={[
                      'text-sm font-semibold px-3 py-1.5 rounded-full border-2 capitalize transition-colors',
                      active
                        ? 'bg-char border-char text-cream'
                        : 'bg-white border-char/30 text-char hover:border-char',
                    ].join(' ')}
                  >
                    {m}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="block font-data text-[11px] uppercase tracking-widest text-char/60 mb-1.5">
              Occasions
            </legend>
            <div className="flex flex-wrap gap-2">
              {OCCASIONS.map((o) => {
                const active = occasions.includes(o)
                return (
                  <button
                    key={o}
                    type="button"
                    onClick={() => setOccasions(toggle(occasions, o))}
                    className={[
                      'text-sm font-semibold px-3 py-1.5 rounded-full border-2 capitalize transition-colors',
                      active
                        ? 'bg-mustard border-char text-char'
                        : 'bg-white border-char/30 text-char hover:border-char',
                    ].join(' ')}
                  >
                    {o}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div>
            <label className="block font-data text-[11px] uppercase tracking-widest text-char/60 mb-1.5">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Qualitative observations, follow-ups, etc."
              className="w-full h-24 rounded-lg border-2 border-char bg-white px-3 py-2 text-sm focus:outline-none focus:ring-4 focus:ring-mustard"
            />
          </div>
        </div>
      </div>
    </form>
  )
}
