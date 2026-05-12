import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { aggregate } from '../lib/aggregate'
import {
  MIXED_BAR_CLASS,
  MIXED_DOT_CLASS,
  personaMix,
  type PersonaMixRow,
} from '../lib/personas'
import { useInterviews } from '../lib/useInterviews'
import type { Interview, RankedItem } from '../lib/types'

const BAR_COLORS = ['bg-mustard', 'bg-honey', 'bg-pickle', 'bg-pink']

function BarRow({
  label,
  count,
  percentage,
  max,
  colorClass = 'bg-mustard',
}: {
  label: string
  count: number
  percentage: number
  max: number
  colorClass?: string
}) {
  const width = max === 0 ? 0 : Math.round((count / max) * 100)
  return (
    <div className="flex items-center gap-3 py-1.5">
      <div className="w-28 text-sm text-char capitalize truncate">{label}</div>
      <div className="flex-1 h-4 bg-cream-deep rounded border border-char/20 overflow-hidden">
        <div
          className={`h-full ${colorClass}`}
          style={{ width: `${width}%` }}
        />
      </div>
      <div className="w-24 text-right font-data text-sm text-char tabular-nums">
        {count} <span className="text-char/40">({percentage}%)</span>
      </div>
    </div>
  )
}

function RankedList({
  items,
  paletteOffset = 0,
}: {
  items: RankedItem[]
  paletteOffset?: number
}) {
  if (items.length === 0) {
    return (
      <p className="font-data text-xs uppercase tracking-widest text-char/40">
        No data yet
      </p>
    )
  }
  const max = items[0].count
  return (
    <ol className="space-y-1">
      {items.map((item, idx) => (
        <li key={item.name} className="flex items-center gap-3">
          <span className="font-data w-6 text-xs text-char/40 tabular-nums text-right">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <div className="flex-1">
            <BarRow
              label={item.name}
              count={item.count}
              percentage={item.percentage}
              max={max}
              colorClass={BAR_COLORS[(idx + paletteOffset) % BAR_COLORS.length]}
            />
          </div>
        </li>
      ))}
    </ol>
  )
}

function Card({
  title,
  subtitle,
  children,
  accent = false,
}: {
  title: string
  subtitle?: string
  children: React.ReactNode
  accent?: boolean
}) {
  return (
    <section
      className={[
        'rounded-2xl border-2 border-char p-5',
        accent ? 'bg-mustard' : 'bg-white',
      ].join(' ')}
    >
      <header className="mb-4">
        <h2 className="font-display text-2xl text-char leading-none">
          {title}
        </h2>
        {subtitle && (
          <p className="font-data text-[10px] uppercase tracking-widest text-char/50 mt-1">
            {subtitle}
          </p>
        )}
      </header>
      {children}
    </section>
  )
}

function PersonaMixCard({ interviews }: { interviews: Interview[] }) {
  const mix = useMemo(() => personaMix(interviews), [interviews])
  const visible = mix.filter((m) => m.count > 0)
  const top = visible[0]

  return (
    <section className="rounded-2xl border-2 border-char bg-char text-cream p-5">
      <header className="mb-4 flex items-end justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-display text-2xl text-mustard leading-none">
            PERSONA MIX
          </h2>
          <p className="font-data text-[10px] uppercase tracking-widest text-cream/60 mt-1">
            PATTY archetypes · auto-classified from tags
          </p>
        </div>
        {top && (
          <div className="text-right">
            <div className="font-data text-[10px] uppercase tracking-widest text-cream/60">
              Most common
            </div>
            <div className="font-display text-2xl text-cream leading-none mt-0.5">
              {top.persona ? `${top.persona.emoji} ${top.persona.name.toUpperCase()}` : 'MIXED'}
            </div>
          </div>
        )}
      </header>

      <div className="h-7 rounded-md border-2 border-cream/20 overflow-hidden flex">
        {visible.map((row) => {
          const cls = row.persona ? row.persona.barClass : MIXED_BAR_CLASS
          return (
            <div
              key={row.id}
              className={`h-full ${cls}`}
              style={{ width: `${row.pct}%` }}
              title={`${row.persona?.name ?? 'Mixed'}: ${row.count} (${row.pct}%)`}
            />
          )
        })}
      </div>

      <ol className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
        {mix.map((row: PersonaMixRow) => {
          const dot = row.persona ? row.persona.dotClass : MIXED_DOT_CLASS
          const label = row.persona
            ? `${row.persona.emoji} ${row.persona.name}`
            : 'Mixed / unclear'
          return (
            <li key={row.id} className="flex items-center gap-3">
              <span
                className={`w-3 h-3 rounded-full border ${dot} flex-shrink-0`}
                aria-hidden
              />
              <Link
                to={`/interviews?persona=${row.id}`}
                className="flex-1 text-sm hover:text-mustard transition-colors truncate"
              >
                {label}
              </Link>
              <span className="font-data text-sm tabular-nums">
                {row.count}
              </span>
              <span className="font-data text-[10px] uppercase tracking-widest text-cream/50 tabular-nums w-10 text-right">
                {row.pct}%
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function Dashboard() {
  const { interviews } = useInterviews()
  const agg = useMemo(() => aggregate(interviews), [interviews])
  const lastUpdated = useMemo(() => {
    if (interviews.length === 0) return null
    const t = Math.max(
      ...interviews.map((i) => new Date(i.updatedAt).getTime()),
    )
    return new Date(t)
  }, [interviews])

  if (interviews.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-char bg-white p-12 text-center">
        <div className="text-5xl">🍔</div>
        <h2 className="font-display text-4xl text-char mt-4 leading-none">
          NO INTERVIEWS YET
        </h2>
        <p className="mt-2 text-sm text-char/70">
          Drop in your first interview to see the stack take shape.
        </p>
        <Link
          to="/new"
          className="inline-flex items-center mt-6 rounded-md bg-char hover:bg-honey text-cream hover:text-char text-sm font-bold uppercase tracking-wide px-5 py-2.5 transition-colors"
        >
          + New interview
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="font-data text-[10px] uppercase tracking-[0.25em] text-char/50">
            Your interview stack
          </div>
          <h1 className="font-display text-6xl text-char leading-none mt-1">
            DASHBOARD.
          </h1>
          <p className="font-data text-sm text-char/60 mt-2">
            <span className="font-bold text-char">{agg.totalInterviews}</span>{' '}
            interview{agg.totalInterviews === 1 ? '' : 's'} tagged
            {lastUpdated &&
              ` · last touched ${lastUpdated.toLocaleString(undefined, {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}`}
          </p>
        </div>
        <Link
          to="/new"
          className="rounded-md bg-char hover:bg-honey text-cream hover:text-char text-sm font-bold uppercase tracking-wide px-4 py-2 transition-colors"
        >
          + New interview
        </Link>
      </div>

      <PersonaMixCard interviews={interviews} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card
          title="TOP CRAVINGS"
          subtitle="Toppings · ranked by mentions"
          accent
        >
          <RankedList items={agg.toppings} />
        </Card>
        <Card title="HOT SPOTS" subtitle="Locations · where it goes down">
          <RankedList items={agg.locations} paletteOffset={1} />
        </Card>
        <Card title="THE CLOCK" subtitle="Meal times · when people bite">
          <ol className="space-y-1">
            {[...agg.mealTimes]
              .sort((a, b) => b.count - a.count)
              .map((m, idx) => (
                <li key={m.time}>
                  <BarRow
                    label={m.time}
                    count={m.count}
                    percentage={m.percentage}
                    max={Math.max(...agg.mealTimes.map((x) => x.count), 1)}
                    colorClass={BAR_COLORS[idx % BAR_COLORS.length]}
                  />
                </li>
              ))}
          </ol>
        </Card>
        <Card title="THE VIBE" subtitle="Occasions · context of the meal">
          <ol className="space-y-1">
            {[...agg.occasions]
              .sort((a, b) => b.count - a.count)
              .map((o, idx) => (
                <li key={o.occasion}>
                  <BarRow
                    label={o.occasion}
                    count={o.count}
                    percentage={o.percentage}
                    max={Math.max(...agg.occasions.map((x) => x.count), 1)}
                    colorClass={BAR_COLORS[(idx + 2) % BAR_COLORS.length]}
                  />
                </li>
              ))}
          </ol>
        </Card>
      </div>
    </div>
  )
}
