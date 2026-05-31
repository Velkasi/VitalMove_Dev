import {
  computeStreak,
  sessionDates,
  painSeries,
  painTrend,
  sessionsThisMonth,
} from '@/lib/sessionStats'
import type { ProgressTracking } from '@/types/app.types'

const day = (iso: string, completed = true, pain: number | null = null): ProgressTracking => ({
  id: `${iso}-${Math.random()}`,
  patient_id: 'p1',
  patient_program_id: 'pp1',
  program_exercise_id: 'pe1',
  scheduled_date: iso,
  completed_at: completed ? `${iso}T09:00:00Z` : null,
  sets_completed: 3,
  pain_level: pain,
  difficulty_felt: 2,
  patient_notes: null,
  video_watch_percent: 100,
  created_at: `${iso}T09:00:00Z`,
})

// Même sémantique que computeStreak (minuit local → clé via toISOString),
// pour aligner les clés de jour quel que soit le fuseau.
function isoOffset(daysAgo: number): string {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return new Date(d.getTime() - daysAgo * 86400000).toISOString().split('T')[0]
}

describe('sessionStats', () => {
  it('sessionDates: dédoublonne et trie du plus récent au plus ancien', () => {
    const h = [day('2026-05-01'), day('2026-05-03'), day('2026-05-03'), day('2026-05-02', false)]
    expect(sessionDates(h)).toEqual(['2026-05-03', '2026-05-01'])
  })

  it('computeStreak: compte les jours consécutifs terminant aujourd’hui', () => {
    const h = [day(isoOffset(0)), day(isoOffset(1)), day(isoOffset(2))]
    expect(computeStreak(h)).toBe(3)
  })

  it('computeStreak: 0 si la dernière séance est trop ancienne', () => {
    expect(computeStreak([day(isoOffset(5))])).toBe(0)
  })

  it('computeStreak: vide → 0', () => {
    expect(computeStreak([])).toBe(0)
  })

  it('painSeries + painTrend: tendance positive = douleur en baisse', () => {
    const h = [
      day('2026-05-01', true, 6),
      day('2026-05-02', true, 5),
      day('2026-05-03', true, 3),
    ]
    const series = painSeries(h)
    expect(series.map((p) => p.v)).toEqual([6, 5, 3])
    expect(painTrend(series)).toBe(3) // 6 - 3
  })

  it('painSeries: ignore les entrées sans douleur ou non complétées', () => {
    const h = [day('2026-05-01', true, null), day('2026-05-02', false, 8)]
    expect(painSeries(h)).toHaveLength(0)
  })

  it('sessionsThisMonth: compte les séances du mois courant', () => {
    const h = [day(isoOffset(0)), day(isoOffset(1))]
    expect(sessionsThisMonth(h)).toBeGreaterThanOrEqual(1)
  })
})
