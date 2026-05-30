// Agrégations de progression côté client (Goal 3, §6 : streak client-first).
// Une "séance" = une date planifiée pour laquelle au moins un exercice a été validé.
import type { ProgressTracking } from '@/types/app.types'

const DAY = 1000 * 60 * 60 * 24
const dayKey = (d: Date) => d.toISOString().split('T')[0]

/** Dates de séances (YYYY-MM-DD) validées, triées du plus récent au plus ancien. */
export function sessionDates(history: ProgressTracking[]): string[] {
  const set = new Set<string>()
  for (const p of history) {
    if (p.completed_at) set.add(p.scheduled_date)
  }
  return [...set].sort((a, b) => (a < b ? 1 : -1))
}

/** Nombre de jours consécutifs de séances se terminant aujourd'hui ou hier. */
export function computeStreak(history: ProgressTracking[], now: Date = new Date()): number {
  const dates = new Set(sessionDates(history))
  if (dates.size === 0) return 0

  const today = new Date(now)
  today.setHours(0, 0, 0, 0)

  // La série reste valide si la dernière séance date d'aujourd'hui ou d'hier.
  let cursor = new Date(today)
  if (!dates.has(dayKey(cursor))) {
    cursor = new Date(today.getTime() - DAY)
    if (!dates.has(dayKey(cursor))) return 0
  }

  let streak = 0
  while (dates.has(dayKey(cursor))) {
    streak++
    cursor = new Date(cursor.getTime() - DAY)
  }
  return streak
}

/** 7 jours de la semaine courante (lundi → dimanche) avec drapeau "séance faite". */
export function weekSeries(
  history: ProgressTracking[],
  now: Date = new Date()
): { d: string; done: boolean; isToday: boolean }[] {
  const labels = ['L', 'M', 'M', 'J', 'V', 'S', 'D']
  const dates = new Set(sessionDates(history))
  const today = new Date(now)
  today.setHours(0, 0, 0, 0)
  const dow = (today.getDay() + 6) % 7 // 0 = lundi
  const monday = new Date(today.getTime() - dow * DAY)

  return labels.map((label, i) => {
    const d = new Date(monday.getTime() + i * DAY)
    const key = dayKey(d)
    return { d: label, done: dates.has(key), isToday: key === dayKey(today) }
  })
}

/** Douleur moyenne par séance, des plus récentes (jusqu'à `limit`), ordre chronologique. */
export function painSeries(
  history: ProgressTracking[],
  limit = 7
): { d: string; v: number }[] {
  const byDate = new Map<string, { sum: number; n: number }>()
  for (const p of history) {
    if (p.pain_level == null || !p.completed_at) continue
    const acc = byDate.get(p.scheduled_date) ?? { sum: 0, n: 0 }
    acc.sum += p.pain_level
    acc.n += 1
    byDate.set(p.scheduled_date, acc)
  }
  const labels = ['L', 'M', 'M', 'J', 'V', 'S', 'D']
  return [...byDate.entries()]
    .sort((a, b) => (a[0] < b[0] ? -1 : 1))
    .slice(-limit)
    .map(([date, acc]) => {
      const dow = (new Date(date).getDay() + 6) % 7
      return { d: labels[dow], v: Math.round((acc.sum / acc.n) * 10) / 10 }
    })
}

/** Tendance de douleur : différence (premier - dernier) sur la série. */
export function painTrend(series: { v: number }[]): number {
  if (series.length < 2) return 0
  return Math.round((series[0].v - series[series.length - 1].v) * 10) / 10
}

/** Nombre de séances réalisées dans le mois courant. */
export function sessionsThisMonth(history: ProgressTracking[], now: Date = new Date()): number {
  const y = now.getFullYear()
  const m = now.getMonth()
  return sessionDates(history).filter((d) => {
    const dt = new Date(d)
    return dt.getFullYear() === y && dt.getMonth() === m
  }).length
}
