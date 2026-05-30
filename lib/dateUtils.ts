// TODO: Utilitaires de dates — formater, calculer intervalles, etc.

/** Formate une date ISO en "DD/MM/YYYY" */
export function formatDate(isoDate: string): string {
  const d = new Date(isoDate)
  return d.toLocaleDateString('fr-FR')
}

/** Retourne "Aujourd'hui", "Hier" ou la date formatée */
export function formatRelativeDate(isoDate: string): string {
  const date = new Date(isoDate)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)

  if (date.toDateString() === today.toDateString()) return "Aujourd'hui"
  if (date.toDateString() === yesterday.toDateString()) return 'Hier'
  return formatDate(isoDate)
}

/** Retourne la date d'aujourd'hui en format YYYY-MM-DD */
export function todayISO(): string {
  return new Date().toISOString().split('T')[0]
}

/** Calcule le nombre de jours entre deux dates */
export function daysBetween(from: string, to: string): number {
  const a = new Date(from).getTime()
  const b = new Date(to).getTime()
  return Math.round((b - a) / (1000 * 60 * 60 * 24))
}

/** "Mercredi 28 mai" — date longue en français, capitalisée. */
export function formatLongFrDate(date: Date = new Date()): string {
  const s = date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/** "14:30" — heure d'un timestamp ISO. */
export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

/** Salutation selon l'heure (Bonjour / Bonsoir). */
export function greeting(date: Date = new Date()): string {
  const h = date.getHours()
  return h >= 18 || h < 5 ? 'Bonsoir' : 'Bonjour'
}

/** Premier prénom d'un nom complet. */
export function firstName(fullName?: string | null): string {
  if (!fullName) return ''
  return fullName.trim().split(/\s+/)[0]
}

/** Initiales (max 2) d'un nom complet. */
export function initials(fullName?: string | null): string {
  if (!fullName) return '?'
  const parts = fullName.trim().split(/\s+/)
  return (parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')
}
