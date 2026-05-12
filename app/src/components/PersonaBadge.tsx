import {
  MIXED_BADGE_CLASS,
  PERSONAS,
  type PersonaKey,
} from '../lib/personas'

export function PersonaBadge({
  id,
  size = 'sm',
}: {
  id: PersonaKey
  size?: 'sm' | 'md'
}) {
  const padding = size === 'md' ? 'px-3 py-1' : 'px-2 py-0.5'
  const textSize = size === 'md' ? 'text-sm' : 'text-[10px]'

  if (id === 'mixed') {
    return (
      <span
        className={`inline-flex items-center gap-1 ${textSize} font-bold uppercase tracking-widest ${padding} rounded-full border ${MIXED_BADGE_CLASS}`}
      >
        Mixed
      </span>
    )
  }
  const p = PERSONAS[id]
  return (
    <span
      className={`inline-flex items-center gap-1 ${textSize} font-bold uppercase tracking-widest ${padding} rounded-full border ${p.badgeClass}`}
    >
      <span aria-hidden>{p.emoji}</span>
      <span>{p.shortName}</span>
    </span>
  )
}
