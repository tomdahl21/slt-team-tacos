import { useMemo, useState, type KeyboardEvent } from 'react'

interface TagInputProps {
  label: string
  placeholder?: string
  values: string[]
  suggestions?: string[]
  onChange: (next: string[]) => void
}

export function TagInput({
  label,
  placeholder,
  values,
  suggestions = [],
  onChange,
}: TagInputProps) {
  const [draft, setDraft] = useState('')

  const existingLower = useMemo(
    () => new Set(values.map((v) => v.toLowerCase())),
    [values],
  )

  const matches = useMemo(() => {
    const q = draft.trim().toLowerCase()
    if (!q) return []
    return suggestions
      .filter(
        (s) =>
          s.toLowerCase().includes(q) && !existingLower.has(s.toLowerCase()),
      )
      .slice(0, 5)
  }, [draft, suggestions, existingLower])

  const addTag = (raw: string) => {
    const name = raw.trim()
    if (!name) return
    if (existingLower.has(name.toLowerCase())) {
      setDraft('')
      return
    }
    onChange([...values, name])
    setDraft('')
  }

  const removeTag = (idx: number) => {
    const next = values.slice()
    next.splice(idx, 1)
    onChange(next)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag(draft)
    } else if (e.key === 'Backspace' && draft === '' && values.length > 0) {
      removeTag(values.length - 1)
    }
  }

  return (
    <div>
      <label className="block font-data text-[11px] uppercase tracking-widest text-char/60 mb-1.5">
        {label}
      </label>
      <div className="rounded-lg border-2 border-char bg-white px-2 py-1.5 flex flex-wrap gap-1.5 focus-within:ring-4 focus-within:ring-mustard focus-within:ring-offset-0">
        {values.map((v, idx) => (
          <span
            key={`${v}-${idx}`}
            className="inline-flex items-center gap-1 rounded-full bg-mustard text-char text-xs font-semibold px-2.5 py-0.5 border border-char"
          >
            {v}
            <button
              type="button"
              onClick={() => removeTag(idx)}
              className="text-char hover:text-honey"
              aria-label={`Remove ${v}`}
            >
              ×
            </button>
          </span>
        ))}
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => addTag(draft)}
          placeholder={placeholder ?? 'Type and press Enter'}
          className="flex-1 min-w-[8rem] outline-none text-sm py-0.5 bg-transparent"
        />
      </div>
      {matches.length > 0 && (
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          <span className="font-data text-[10px] uppercase tracking-widest text-char/50 self-center">
            Suggestions
          </span>
          {matches.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => addTag(m)}
              className="text-xs rounded-full bg-cream-deep hover:bg-mustard text-char px-2.5 py-0.5 border border-char/30 hover:border-char transition-colors"
            >
              + {m}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
