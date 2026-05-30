// Dérive la "séance du jour" : programme actif + exercices + état de validation.
// Partagé par l'Accueil (P1), la liste d'exercices (P2) et le lecteur (P2).
import { useMemo } from 'react'
import { useActiveProgram } from '@/hooks/usePrograms'
import { useTodayProgress } from '@/hooks/useProgress'
import type { Exercise, ProgressTracking } from '@/types/app.types'

export interface SessionExercise {
  programExerciseId: string
  exerciseId: string
  exercise?: Exercise
  name: string
  zone: string
  sets: number
  reps: number
  hold: number
  minutes: number
  steps: string[]
  videoId?: string
  done: boolean
}

function toSteps(instructions?: string | null, description?: string | null): string[] {
  const src = instructions || description || ''
  return src
    .split(/\r?\n|(?<=\.)\s+(?=[A-ZÀ-Ý])/)
    .map((s) => s.trim())
    .filter(Boolean)
}

export function useTodaySession(patientId: string) {
  const programQ = useActiveProgram(patientId)
  const progressQ = useTodayProgress(patientId)

  const exercises = useMemo<SessionExercise[]>(() => {
    const pes = programQ.data?.programs?.program_exercises ?? []
    const doneIds = new Set(
      ((progressQ.data ?? []) as ProgressTracking[]).filter((p) => p.completed_at).map((p) => p.program_exercise_id)
    )
    return [...pes]
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((pe) => {
        const ex = pe.exercises
        const minutes = ex?.duration_seconds ? Math.max(1, Math.round(ex.duration_seconds / 60)) : 4
        return {
          programExerciseId: pe.id,
          exerciseId: pe.exercise_id,
          exercise: ex,
          name: ex?.title ?? 'Exercice',
          zone: ex?.body_part ?? '',
          sets: pe.sets ?? 1,
          reps: pe.repetitions ?? 0,
          hold: pe.hold_seconds ?? 0,
          minutes,
          steps: toSteps(pe.instructions, ex?.description),
          videoId: ex?.videos?.[0]?.id,
          done: doneIds.has(pe.id),
        }
      })
  }, [programQ.data, progressQ.data])

  const total = exercises.length
  const doneCount = exercises.filter((e) => e.done).length
  const totalMinutes = exercises.reduce((sum, e) => sum + e.minutes, 0)

  return {
    isLoading: programQ.isLoading || progressQ.isLoading,
    isError: programQ.isError,
    refetch: () => {
      programQ.refetch()
      progressQ.refetch()
    },
    patientProgramId: programQ.data?.id ?? null,
    programTitle: programQ.data?.programs?.title ?? 'Votre programme',
    startDate: programQ.data?.start_date ?? null,
    durationWeeks: programQ.data?.programs?.duration_weeks ?? null,
    exercises,
    total,
    doneCount,
    totalMinutes,
    progress: total ? doneCount / total : 0,
  }
}
