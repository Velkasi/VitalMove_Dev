// Set d'icônes VitalMove — porté depuis design/vitalmove/project/app/theme.jsx (ICONS).
// viewBox 24×24. `fill: true` = path rempli ; sinon stroke (cap 'round' par défaut, ou `cap`).
export interface IconPath {
  d: string
  fill?: boolean
  cap?: 'round' | 'butt' | 'square'
}

const P = (d: string, extra: Omit<IconPath, 'd'> = {}): IconPath => ({ d, ...extra })

export const ICONS = {
  home: [P('M4 11.2 12 4l8 7.2'), P('M6.2 9.6V20h11.6V9.6'), P('M10 20v-4.8h4V20')],
  dumbbell: [P('M6.5 8.5v7'), P('M3.5 10.2v3.6'), P('M17.5 8.5v7'), P('M20.5 10.2v3.6'), P('M6.5 12h11')],
  trend: [P('M3 17l5.5-5.5 3.5 3 8-8'), P('M16 6.5h4v4')],
  user: [P('M12 12.2a3.8 3.8 0 100-7.6 3.8 3.8 0 000 7.6z'), P('M5 20c0.6-3.8 3.6-6 7-6s6.4 2.2 7 6')],
  play: [P('M8 5.2 19 12 8 18.8z', { fill: true })],
  pause: [P('M9 5v14', { cap: 'round' }), P('M15 5v14', { cap: 'round' })],
  check: [P('M5 12.5 9.5 17 19 7')],
  chevronR: [P('M9.5 5.5 16 12l-6.5 6.5')],
  chevronL: [P('M14.5 5.5 8 12l6.5 6.5')],
  chevronD: [P('M5.5 9.5 12 16l6.5-6.5')],
  bell: [P('M6 10a6 6 0 0112 0c0 6 2.5 6 2.5 8.5h-17C3.5 16 6 16 6 10z'), P('M10 21.5a2.2 2.2 0 004 0')],
  pill: [P('M9.5 14.5l5-5a3.5 3.5 0 015 5l-5 5a3.5 3.5 0 01-5-5z'), P('M12 12l5 5')],
  phone: [P('M5.5 4h3l1.8 4.5-2.2 1.4a13 13 0 005.9 5.9l1.4-2.2L20 19.5v3c0 .9-.8 1.6-1.7 1.5A17.5 17.5 0 014 6.7C3.9 5.8 4.6 5 5.5 5z')],
  heart: [P('M12 20.5s-7.5-4.8-9.7-9.4A5.2 5.2 0 0112 5.3a5.2 5.2 0 019.7 5.8C19.5 15.7 12 20.5 12 20.5z', { fill: true })],
  clock: [P('M12 21a9 9 0 100-18 9 9 0 000 18z'), P('M12 7.5V12l3 2')],
  flame: [P('M12 3.2c2.8 3.6 4.8 5.8 4.8 8.8a4.8 4.8 0 11-9.6 0c0-1.1.4-2 1.2-3 .9 1.2 2 1.1 2-1 0-1.9.4-3.3 1.6-4.8z', { fill: true })],
  calendar: [P('M4.5 6.5h15v13h-15z'), P('M4.5 10.5h15'), P('M8.5 4v3'), P('M15.5 4v3')],
  plus: [P('M12 5.5v13'), P('M5.5 12h13')],
  x: [P('M6.5 6.5l11 11'), P('M17.5 6.5l-11 11')],
  arrowR: [P('M5 12h13'), P('M12.5 6.5 18 12l-5.5 5.5')],
  sliders: [P('M4 8h9'), P('M17 8h3'), P('M4 16h3'), P('M11 16h9'), P('M15 6v4'), P('M7 14v4')],
  shield: [P('M12 3.2l7 2.6v5.7c0 4.8-3.4 7.6-7 8.8-3.6-1.2-7-4-7-8.8V5.8z')],
  sparkle: [P('M12 4l1.6 4.8L18 10.4l-4.4 1.6L12 17l-1.6-5L6 10.4l4.4-1.6z', { fill: true })],
  chat: [P('M4.5 5.5h15v10h-9.5l-5.5 4.5z')],
  video: [P('M3.5 7.5h11v9h-11z'), P('M14.5 10.5 20 7.5v9l-5.5-3')],
  star: [P('M12 4l2.3 4.9 5.2.7-3.8 3.6.9 5.2L12 16.4 7.4 18.4l.9-5.2L4.5 9.6l5.2-.7z', { fill: true })],
  refresh: [P('M19 6.5A8 8 0 105 12'), P('M19 4v3.5h-3.5')],
  leaf: [P('M5 19c0-8 6-13 14-13 0 8-6 13-14 13z'), P('M5 19c3-4 5.5-6 9-8')],
} as const

export type IconName = keyof typeof ICONS
