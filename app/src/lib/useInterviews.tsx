import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  loadInterviews,
  newInterviewId,
  resetToSeed,
  saveInterviews,
} from './storage'
import type { Interview, InterviewTags } from './types'

interface InterviewsContextValue {
  interviews: Interview[]
  getInterview: (id: string) => Interview | undefined
  createInterview: (input: {
    rawText: string
    tags: InterviewTags
    notes: string
  }) => Interview
  updateInterview: (id: string, patch: Partial<Interview>) => void
  deleteInterview: (id: string) => void
  reset: () => void
}

const InterviewsContext = createContext<InterviewsContextValue | null>(null)

export function InterviewsProvider({ children }: { children: ReactNode }) {
  const [interviews, setInterviews] = useState<Interview[]>(() =>
    loadInterviews(),
  )

  const persist = useCallback((next: Interview[]) => {
    setInterviews(next)
    saveInterviews(next)
  }, [])

  const getInterview = useCallback(
    (id: string) => interviews.find((i) => i.id === id),
    [interviews],
  )

  const createInterview = useCallback<InterviewsContextValue['createInterview']>(
    (input) => {
      const now = new Date().toISOString()
      const interview: Interview = {
        id: newInterviewId(),
        createdAt: now,
        updatedAt: now,
        rawText: input.rawText,
        tags: input.tags,
        notes: input.notes,
        qualityFlag: null,
      }
      const next = [interview, ...interviews]
      persist(next)
      return interview
    },
    [interviews, persist],
  )

  const updateInterview = useCallback<InterviewsContextValue['updateInterview']>(
    (id, patch) => {
      const next = interviews.map((i) =>
        i.id === id
          ? { ...i, ...patch, updatedAt: new Date().toISOString() }
          : i,
      )
      persist(next)
    },
    [interviews, persist],
  )

  const deleteInterview = useCallback<InterviewsContextValue['deleteInterview']>(
    (id) => {
      persist(interviews.filter((i) => i.id !== id))
    },
    [interviews, persist],
  )

  const reset = useCallback(() => {
    setInterviews(resetToSeed())
  }, [])

  const value = useMemo<InterviewsContextValue>(
    () => ({
      interviews,
      getInterview,
      createInterview,
      updateInterview,
      deleteInterview,
      reset,
    }),
    [
      interviews,
      getInterview,
      createInterview,
      updateInterview,
      deleteInterview,
      reset,
    ],
  )

  return (
    <InterviewsContext.Provider value={value}>
      {children}
    </InterviewsContext.Provider>
  )
}

export function useInterviews(): InterviewsContextValue {
  const ctx = useContext(InterviewsContext)
  if (!ctx) {
    throw new Error('useInterviews must be used inside InterviewsProvider')
  }
  return ctx
}
