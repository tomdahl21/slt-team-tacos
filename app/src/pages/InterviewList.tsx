import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PersonaBadge } from '../components/PersonaBadge'
import {
  PERSONAS,
  PERSONA_ORDER,
  classifyInterview,
  type PersonaKey,
} from '../lib/personas'
import { useInterviews } from '../lib/useInterviews'

function previewText(text: string): string {
  if (!text) return '(no transcript)'
  const flat = text.replace(/\s+/g, ' ').trim()
  return flat.length > 90 ? flat.slice(0, 90) + '…' : flat
}

function flagBadgeClass(flag: string | null) {
  switch (flag) {
    case 'high':
      return 'bg-pickle text-char'
    case 'medium':
      return 'bg-mustard text-char'
    case 'low':
      return 'bg-honey text-cream'
    default:
      return 'bg-cream-deep text-char/60'
  }
}

const FILTER_PILLS: Array<{ key: PersonaKey | 'all'; label: string }> = [
  { key: 'all', label: 'All' },
  ...PERSONA_ORDER.map((id) => ({
    key: id as PersonaKey,
    label: `${PERSONAS[id].emoji} ${PERSONAS[id].shortName}`,
  })),
  { key: 'mixed' as PersonaKey, label: 'Mixed' },
]

export function InterviewList() {
  const { interviews, deleteInterview } = useInterviews()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeFilter = (searchParams.get('persona') ?? 'all') as
    | PersonaKey
    | 'all'

  const enriched = useMemo(
    () =>
      interviews.map((i) => ({
        interview: i,
        classification: classifyInterview(i),
      })),
    [interviews],
  )

  const filtered = useMemo(() => {
    if (activeFilter === 'all') return enriched
    return enriched.filter((row) => row.classification.personaId === activeFilter)
  }, [enriched, activeFilter])

  const sorted = useMemo(
    () =>
      [...filtered].sort(
        (a, b) =>
          new Date(b.interview.createdAt).getTime() -
          new Date(a.interview.createdAt).getTime(),
      ),
    [filtered],
  )

  const onDelete = (id: string) => {
    if (confirm('Delete this interview? This cannot be undone.')) {
      deleteInterview(id)
    }
  }

  const setFilter = (key: PersonaKey | 'all') => {
    const next = new URLSearchParams(searchParams)
    if (key === 'all') {
      next.delete('persona')
    } else {
      next.set('persona', key)
    }
    setSearchParams(next, { replace: true })
  }

  const filterCounts = useMemo(() => {
    const out: Record<string, number> = { all: enriched.length, mixed: 0 }
    for (const id of PERSONA_ORDER) out[id] = 0
    for (const row of enriched) out[row.classification.personaId] += 1
    return out
  }, [enriched])

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="font-data text-[10px] uppercase tracking-[0.25em] text-char/50">
            Every interview, every bite
          </div>
          <h1 className="font-display text-5xl text-char leading-none mt-1">
            ALL INTERVIEWS.
          </h1>
          <p className="font-data text-sm text-char/60 mt-2">
            <span className="font-bold text-char">{interviews.length}</span>{' '}
            interview{interviews.length === 1 ? '' : 's'} on file
            {activeFilter !== 'all' && (
              <>
                {' '}· showing{' '}
                <span className="font-bold text-char">{sorted.length}</span> after filter
              </>
            )}
          </p>
        </div>
        <Link
          to="/new"
          className="rounded-md bg-char hover:bg-honey text-cream hover:text-char text-sm font-bold uppercase tracking-wide px-4 py-2 transition-colors"
        >
          + New interview
        </Link>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-data text-[10px] uppercase tracking-widest text-char/50 mr-1">
          Filter by persona
        </span>
        {FILTER_PILLS.map((p) => {
          const active = activeFilter === p.key
          const count = filterCounts[p.key as string] ?? 0
          return (
            <button
              key={p.key}
              type="button"
              onClick={() => setFilter(p.key as PersonaKey | 'all')}
              className={[
                'inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full border-2 transition-colors',
                active
                  ? 'bg-char text-cream border-char'
                  : 'bg-white text-char border-char/30 hover:border-char',
              ].join(' ')}
            >
              <span>{p.label}</span>
              <span
                className={[
                  'font-data text-[10px] tabular-nums px-1.5 py-0.5 rounded-full',
                  active ? 'bg-mustard text-char' : 'bg-cream-deep text-char/70',
                ].join(' ')}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {sorted.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-char bg-white p-10 text-center">
          <div className="text-4xl">🍔</div>
          <p className="font-display text-2xl mt-3">
            {activeFilter === 'all'
              ? 'NOTHING ON THE GRILL YET.'
              : 'NO MATCHES FOR THIS PERSONA.'}
          </p>
          {activeFilter === 'all' ? (
            <Link
              to="/new"
              className="inline-flex items-center mt-4 text-sm font-semibold text-char hover:text-honey"
            >
              Add your first interview →
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="inline-flex items-center mt-4 text-sm font-semibold text-char hover:text-honey"
            >
              Clear filter →
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-char bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-cream-deep border-b-2 border-char">
              <tr>
                <th className="text-left font-data text-[10px] uppercase tracking-widest text-char/60 px-4 py-2.5">
                  Date
                </th>
                <th className="text-left font-data text-[10px] uppercase tracking-widest text-char/60 px-4 py-2.5">
                  Preview
                </th>
                <th className="text-left font-data text-[10px] uppercase tracking-widest text-char/60 px-4 py-2.5">
                  Persona
                </th>
                <th className="text-right font-data text-[10px] uppercase tracking-widest text-char/60 px-4 py-2.5">
                  Tags
                </th>
                <th className="text-left font-data text-[10px] uppercase tracking-widest text-char/60 px-4 py-2.5">
                  Quality
                </th>
                <th className="text-right font-data text-[10px] uppercase tracking-widest text-char/60 px-4 py-2.5">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-char/10">
              {sorted.map(({ interview: i, classification }) => (
                <tr key={i.id} className="hover:bg-cream/60 transition-colors">
                  <td className="px-4 py-2.5 text-char/80 whitespace-nowrap font-data tabular-nums">
                    {new Date(i.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2.5 max-w-md">
                    <Link
                      to={`/interviews/${i.id}`}
                      className="text-char hover:text-honey font-medium"
                    >
                      {previewText(i.rawText)}
                    </Link>
                  </td>
                  <td className="px-4 py-2.5">
                    <PersonaBadge id={classification.personaId} />
                    {classification.personaId !== 'mixed' && (
                      <span className="font-data text-[10px] text-char/40 ml-1.5 tabular-nums">
                        {Math.round(classification.confidence * 100)}%
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-right font-data text-char tabular-nums whitespace-nowrap">
                    <span title="Toppings">{i.tags.toppings.length}t</span>
                    <span className="text-char/30 mx-1">·</span>
                    <span title="Locations">{i.tags.locations.length}l</span>
                  </td>
                  <td className="px-4 py-2.5">
                    <span
                      className={[
                        'inline-flex text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full',
                        flagBadgeClass(i.qualityFlag),
                      ].join(' ')}
                    >
                      {i.qualityFlag ?? 'unrated'}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right whitespace-nowrap">
                    <Link
                      to={`/interviews/${i.id}`}
                      className="text-char font-semibold hover:text-honey mr-4"
                    >
                      View
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDelete(i.id)}
                      className="text-char/60 font-semibold hover:text-honey"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
