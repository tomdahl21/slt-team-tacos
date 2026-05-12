import { useMemo } from 'react'
import {
  BURGER_TRENDS,
  TREND_CATEGORIES,
  type BurgerTrend,
  type TrendMetric,
} from '../lib/trends'
import { useInterviews } from '../lib/useInterviews'

const BAR_COLORS = ['bg-mustard', 'bg-honey', 'bg-pickle', 'bg-pink']

const CATEGORY_BADGE: Record<keyof typeof TREND_CATEGORIES, string> = {
  format: 'bg-mustard text-char',
  flavor: 'bg-honey text-cream',
  protein: 'bg-pickle text-char',
  experience: 'bg-char text-mustard',
}

function VelocityChart({ trends }: { trends: BurgerTrend[] }) {
  const max = Math.max(...trends.map((t) => t.velocityMetric.value), 1)
  return (
    <section className="rounded-2xl border-2 border-char bg-white p-5">
      <header className="mb-4">
        <h2 className="font-display text-2xl text-char leading-none">
          TREND VELOCITY
        </h2>
        <p className="font-data text-[10px] uppercase tracking-widest text-char/50 mt-1">
          Primary growth metric per trend · industry-sourced
        </p>
      </header>
      <ol className="space-y-2.5">
        {trends.map((trend, idx) => {
          const width = Math.round((trend.velocityMetric.value / max) * 100)
          const color = BAR_COLORS[idx % BAR_COLORS.length]
          return (
            <li key={trend.id} className="flex items-center gap-3">
              <a
                href={`#${trend.id}`}
                className="w-44 text-sm font-semibold text-char hover:text-honey truncate"
              >
                {trend.name}
              </a>
              <div className="flex-1 h-4 bg-cream-deep rounded border border-char/20 overflow-hidden">
                <div
                  className={`h-full ${color}`}
                  style={{ width: `${width}%` }}
                />
              </div>
              <div className="w-48 text-right font-data text-sm text-char tabular-nums">
                <span className="font-bold">
                  {trend.velocityMetric.value}
                  {trend.velocityMetric.unit}
                </span>{' '}
                <span className="text-[10px] uppercase tracking-widest text-char/50">
                  {trend.velocityMetric.label}
                </span>
              </div>
            </li>
          )
        })}
      </ol>
      <p className="mt-3 font-data text-[10px] uppercase tracking-widest text-char/40">
        Bars scaled to highest reported metric · units vary per row
      </p>
    </section>
  )
}

function CategoryBreakdown({ trends }: { trends: BurgerTrend[] }) {
  const counts = useMemo(() => {
    const out = { format: 0, flavor: 0, protein: 0, experience: 0 }
    for (const t of trends) out[t.category] += 1
    return out
  }, [trends])
  const max = Math.max(...Object.values(counts), 1)

  return (
    <section className="rounded-2xl border-2 border-char bg-mustard p-5">
      <header className="mb-4">
        <h2 className="font-display text-2xl text-char leading-none">
          WHERE THE ACTION IS
        </h2>
        <p className="font-data text-[10px] uppercase tracking-widest text-char/60 mt-1">
          {trends.length} trends · by category
        </p>
      </header>
      <ol className="space-y-2">
        {(Object.entries(counts) as [keyof typeof counts, number][]).map(
          ([cat, count], idx) => (
            <li key={cat} className="flex items-center gap-3">
              <div className="w-28 text-sm font-semibold text-char capitalize">
                {TREND_CATEGORIES[cat].label}
              </div>
              <div className="flex-1 h-3 bg-cream-deep rounded border border-char/20 overflow-hidden">
                <div
                  className={`h-full ${BAR_COLORS[idx % BAR_COLORS.length]}`}
                  style={{ width: `${(count / max) * 100}%` }}
                />
              </div>
              <div className="w-12 text-right font-data text-sm text-char tabular-nums">
                {count}
              </div>
            </li>
          ),
        )}
      </ol>
    </section>
  )
}

function MetricRow({ metric }: { metric: TrendMetric }) {
  const arrow =
    metric.direction === 'up' ? '▲' : metric.direction === 'down' ? '▼' : '—'
  const arrowColor =
    metric.direction === 'up'
      ? 'text-pickle'
      : metric.direction === 'down'
        ? 'text-honey'
        : 'text-char/40'
  return (
    <div className="flex items-baseline gap-2 text-sm">
      <span className={`text-xs ${arrowColor}`}>{arrow}</span>
      <span className="font-data font-bold text-char tabular-nums">
        {metric.value}
        {metric.unit}
      </span>
      <span className="text-char">{metric.label}</span>
      <span className="font-data text-[10px] uppercase tracking-widest text-char/40">
        · {metric.context}
      </span>
    </div>
  )
}

function TrendCard({ trend }: { trend: BurgerTrend }) {
  return (
    <article
      id={trend.id}
      className="rounded-2xl border-2 border-char bg-white overflow-hidden flex flex-col"
    >
      <div className="relative aspect-[16/10] bg-cream-deep overflow-hidden border-b-2 border-char">
        <img
          src={trend.imageUrl}
          alt={trend.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <span
          className={`absolute top-2 left-2 inline-flex text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border border-char ${CATEGORY_BADGE[trend.category]}`}
        >
          {TREND_CATEGORIES[trend.category].label}
        </span>
        <span className="absolute bottom-1 right-2 font-data text-[10px] uppercase tracking-widest text-cream bg-char/80 px-1.5 py-0.5 rounded">
          {trend.imageCredit}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col gap-3">
        <div>
          <h3 className="font-display text-3xl text-char leading-none">
            {trend.name.toUpperCase()}
          </h3>
          <p className="text-sm text-char/70 mt-1">{trend.tagline}</p>
        </div>
        <p className="text-sm text-char leading-relaxed">{trend.description}</p>
        <div className="space-y-1 pt-1">
          <MetricRow metric={trend.velocityMetric} />
          {trend.metrics.map((m, idx) => (
            <MetricRow key={idx} metric={m} />
          ))}
        </div>
        <div className="text-xs">
          <div className="font-data text-[10px] uppercase tracking-widest text-char/50 mb-1">
            Showing up at
          </div>
          <div className="flex flex-wrap gap-1.5">
            {trend.brandExamples.map((b) => (
              <span
                key={b}
                className="inline-flex text-xs font-medium px-2 py-0.5 rounded-full bg-cream-deep text-char border border-char/30"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-auto pt-3 border-t-2 border-char/10 space-y-1">
          <div className="font-data text-[10px] uppercase tracking-widest text-char/50">
            Sources
          </div>
          {trend.sources.map((s) => (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="block text-xs text-char hover:text-honey font-semibold truncate"
            >
              ↗ {s.title}
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

function OwnDataOverlap({ trends }: { trends: BurgerTrend[] }) {
  const { interviews } = useInterviews()
  const mentionedToppings = useMemo(() => {
    const set = new Set<string>()
    for (const i of interviews)
      for (const t of i.tags.toppings) set.add(t.name.toLowerCase())
    return set
  }, [interviews])

  const keywordHints: Record<string, string[]> = {
    smash: ['smash', 'crispy', 'thin'],
    swicy: ['hot honey', 'spicy', 'jalapeño', 'jalapeno', 'chili'],
    'plant-based': ['veggie', 'beyond', 'impossible', 'plant', 'vegan'],
    'global-fusion': ['kimchi', 'gochujang', 'miso', 'bulgogi', 'tahini'],
    'fat-stack': ['double', 'bacon', 'cheese'],
    'build-your-own': ['custom'],
  }

  const overlap = trends
    .map((t) => {
      const hits = (keywordHints[t.id] ?? []).filter((kw) =>
        Array.from(mentionedToppings).some((m) => m.includes(kw)),
      )
      return { trend: t, hits }
    })
    .filter((row) => row.hits.length > 0)

  if (overlap.length === 0 || interviews.length === 0) return null

  return (
    <section className="rounded-2xl border-2 border-char bg-char text-cream p-5">
      <header className="mb-3">
        <h2 className="font-display text-2xl text-mustard leading-none">
          OVERLAP WITH YOUR INTERVIEWS
        </h2>
        <p className="font-data text-[10px] uppercase tracking-widest text-cream/60 mt-1">
          Trends already showing up in your tagged data
        </p>
      </header>
      <ul className="space-y-2 text-sm">
        {overlap.map(({ trend, hits }) => (
          <li key={trend.id} className="flex items-start gap-2">
            <span className="text-mustard mt-0.5">●</span>
            <div>
              <a
                href={`#${trend.id}`}
                className="font-bold hover:text-mustard transition-colors"
              >
                {trend.name}
              </a>{' '}
              <span className="text-cream/80">
                — your interviews mention: {hits.join(', ')}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function MarketTrends() {
  const sorted = useMemo(
    () =>
      [...BURGER_TRENDS].sort(
        (a, b) => b.velocityMetric.value - a.velocityMetric.value,
      ),
    [],
  )

  return (
    <div className="space-y-6">
      <header>
        <div className="font-data text-[10px] uppercase tracking-[0.25em] text-char/50">
          Industry pulse · what's moving
        </div>
        <h1 className="font-display text-6xl text-char leading-none mt-1">
          MARKET TRENDS.
        </h1>
        <p className="text-sm text-char/70 mt-3 max-w-3xl leading-relaxed">
          Where burgers are going — synthesized from QSR industry reports,
          menu-data trackers, and food-trend forecasts. Use as context when
          reviewing what your interviewees are actually saying.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <VelocityChart trends={sorted} />
        </div>
        <CategoryBreakdown trends={sorted} />
      </div>

      <OwnDataOverlap trends={sorted} />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {sorted.map((t) => (
          <TrendCard key={t.id} trend={t} />
        ))}
      </div>

      <footer className="font-data text-[10px] uppercase tracking-widest text-char/40 leading-relaxed">
        Data points marked “illustrative” are derived from qualitative
        industry coverage rather than published quantitative surveys. Trends
        and images sourced from publicly available reports and Wikimedia
        Commons; each card links to its underlying source.
      </footer>
    </div>
  )
}
