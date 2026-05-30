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
