import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { TagInput } from '../components/TagInput'
import {
  PERSONAS,
  PERSONA_ORDER,
  classifyInterview,
} from '../lib/personas'
import {
  MEAL_TIMES,
  OCCASIONS,
  type MealTime,
  type Occasion,
  type QualityFlag,
} from '../lib/types'
import { useInterviews } from '../lib/useInterviews'

export function InterviewDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { interviews, getInterview, updateInterview, deleteInterview } =
    useInterviews()
  const interview = id ? getInterview(id) : undefined

  const [rawText, setRawText] = useState('')
  const [toppings, setToppings] = useState<string[]>([])
  const [locations, setLocations] = useState<string[]>([])
  const [mealTimes, setMealTimes] = useState<MealTime[]>([])
  const [occasions, setOccasions] = useState<Occasion[]>([])
  const [notes, setNotes] = useState('')
  const [qualityFlag, setQualityFlag] = useState<QualityFlag>(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!interview) return
    setRawText(interview.rawText)
    setToppings(interview.tags.toppings.map((t) => t.name))
    setLocations(interview.tags.locations.map((t) => t.name))
    setMealTimes(interview.tags.mealTimes)
    setOccasions(interview.tags.occasions)
    setNotes(interview.notes)
    setQualityFlag(interview.qualityFlag)
  }, [interview])

  const classification = useMemo(
    () => (interview ? classifyInterview(interview) : null),
    [interview],
  )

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

  if (!interview) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-char bg-white p-10 text-center">
        <div className="text-4xl">🤷</div>
        <p className="font-display text-3xl mt-3">INTERVIEW NOT FOUND.</p>
        <Link
          to="/interviews"
          className="inline-flex items-center mt-4 text-sm font-semibold text-char hover:text-honey"
        >
          ← Back to list
        </Link>
      </div>
    )
  }

  const toggle = <T,>(arr: T[], value: T): T[] =>
    arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]

  const onSave = (e: React.FormEvent) => {
    e.preventDefault()
    const now = new Date().toISOString()
    updateInterview(interview.id, {
      rawText: rawText.trim(),
      tags: {
        toppings: toppings.map((name) => {
          const existing = interview.tags.toppings.find(
            (t) => t.name.toLowerCase() === name.toLowerCase(),
          )
          return existing ?? { name, addedAt: now }
        }),
        locations: locations.map((name) => {
          const existing = interview.tags.locations.find(
            (t) => t.name.toLowerCase() === name.toLowerCase(),
          )
          return existing ?? { name, addedAt: now }
        }),
        mealTimes,
        occasions,
      },
      notes: notes.trim(),
      qualityFlag,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  const onDelete = () => {
    if (confirm('Delete this interview? This cannot be undone.')) {
      deleteInterview(interview.id)
      navigate('/interviews')
    }
  }

  return (
    <form onSubmit={onSave} className="space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <Link
            to="/interviews"
            className="font-data text-xs uppercase tracking-widest text-char/50 hover:text-honey"
          >
            ← Back to interviews
          </Link>
          <h1 className="mt-2 font-display text-5xl text-char leading-none">
            INTERVIEW DETAIL.
          </h1>
          <p className="font-data text-xs uppercase tracking-widest text-char/50 mt-2">
            Created {new Date(interview.createdAt).toLocaleString()} · Updated{' '}
            {new Date(interview.updatedAt).toLocaleString()}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="font-data text-xs uppercase tracking-widest text-pickle font-bold">
              Saved ✓
            </span>
          )}
          <button
            type="button"
            onClick={onDelete}
            className="rounded-md border-2 border-char bg-white hover:bg-honey hover:text-cream text-char text-sm font-bold uppercase tracking-wide px-3 py-1.5 transition-colors"
          >
            Delete
          </button>
          <button
            type="submit"
            className="rounded-md bg-char hover:bg-honey text-cream hover:text-char text-sm font-bold uppercase tracking-wide px-4 py-2 transition-colors"
          >
            Save changes
          </button>
        </div>
      </div>

      {classification && (
        <section className="rounded-2xl border-2 border-char bg-cream-deep p-5 text-char">
          <div className="grid md:grid-cols-3 gap-6 items-start">
            <div className="md:col-span-1">
              <div className="font-data text-[10px] uppercase tracking-widest text-char/60">
                PATTY persona match
              </div>
              {classification.personaId === 'mixed' ? (
                <>
                  <h2 className="font-display text-4xl leading-none mt-1">
                    MIXED.
                  </h2>
                  <p className="text-sm mt-2 text-char/80">
                    Not enough signal in this interview's tags to lock in a
                    persona. Add more toppings, locations, or occasions to
                    classify it.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="font-display text-4xl leading-none mt-1">
                    {PERSONAS[classification.personaId].emoji}{' '}
                    {PERSONAS[classification.personaId].name.toUpperCase()}.
                  </h2>
                  <p className="text-sm mt-2 italic text-char/80">
                    {PERSONAS[classification.personaId].tagline}
                  </p>
                  <p className="text-sm mt-2 text-char/80">
                    {PERSONAS[classification.personaId].description}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 font-data text-xs uppercase tracking-widest">
                    <span className="px-2.5 py-0.5 rounded-full bg-char text-cream tabular-nums">
                      {Math.round(classification.confidence * 100)}% fit
                    </span>
                    <span className="text-char/50">·</span>
                    <span className="text-char/60">
                      {classification.total} signal points
                    </span>
                  </div>
                </>
              )}
            </div>

            <div className="md:col-span-2">
              <div className="font-data text-[10px] uppercase tracking-widest text-char/60 mb-2">
                Score breakdown
              </div>
              <ol className="space-y-1.5">
                {PERSONA_ORDER.map((pid) => {
                  const p = PERSONAS[pid]
                  const score = classification.scores[pid]
                  const max = Math.max(
                    ...Object.values(classification.scores),
                    1,
                  )
                  const pct = (score / max) * 100
                  return (
                    <li key={pid} className="flex items-center gap-3">
                      <span className="w-32 text-xs flex items-center gap-1.5 text-char">
                        <span aria-hidden>{p.emoji}</span>
                        <span>{p.shortName}</span>
                      </span>
                      <div className="flex-1 h-3 bg-white rounded border border-char/20 overflow-hidden">
                        <div
                          className={`h-full ${p.barClass}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="font-data text-xs tabular-nums w-8 text-right text-char">
                        {score}
                      </span>
                    </li>
                  )
                })}
              </ol>
              <p className="font-data text-[10px] uppercase tracking-widest text-char/40 mt-3">
                Auto-classified from this interview's toppings, locations,
                meal times, and occasions
              </p>
            </div>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="block font-data text-[11px] uppercase tracking-widest text-char/60 mb-1.5">
            Raw text
          </label>
          <textarea
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            className="w-full h-[520px] rounded-lg border-2 border-char bg-white px-3 py-2 text-sm font-mono focus:outline-none focus:ring-4 focus:ring-mustard"
          />
        </div>

        <div className="space-y-5">
          <TagInput
            label="Toppings"
            values={toppings}
            suggestions={toppingSuggestions}
            onChange={setToppings}
          />
          <TagInput
            label="Locations"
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
              Quality flag
            </label>
            <select
              value={qualityFlag ?? ''}
              onChange={(e) =>
                setQualityFlag((e.target.value || null) as QualityFlag)
              }
              className="rounded-lg border-2 border-char bg-white px-3 py-1.5 text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-mustard"
            >
              <option value="">Unrated</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div>
            <label className="block font-data text-[11px] uppercase tracking-widest text-char/60 mb-1.5">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full h-28 rounded-lg border-2 border-char bg-white px-3 py-2 text-sm focus:outline-none focus:ring-4 focus:ring-mustard"
            />
          </div>
        </div>
      </div>
    </form>
  )
}
