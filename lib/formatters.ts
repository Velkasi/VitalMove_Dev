import { Theme, Colors } from '@/lib/constants'

/** Formate une durée en secondes en "Xmin Ys" ou "Xs" */
export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return s > 0 ? `${m}min ${s}s` : `${m}min`
}

/** Formate un score EVA 0-10 avec label */
export function formatEVA(level: number): string {
  if (level === 0) return 'Aucune douleur (0)'
  if (level <= 3) return `Légère (${level}/10)`
  if (level <= 6) return `Modérée (${level}/10)`
  return `Intense (${level}/10)`
}

/** Formate un pourcentage d'adhérence avec couleur sémantique */
export function adherenceColor(percent: number): string {
  if (percent >= 80) return Theme.good
  if (percent >= 50) return Colors.status.warning
  return Theme.danger
}

/** Formate la taille d'un fichier en Mo */
export function formatFileSize(bytes: number): string {
  const mb = bytes / (1024 * 1024)
  return `${mb.toFixed(1)} Mo`
}
