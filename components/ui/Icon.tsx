// Icon — rendu SVG des paths VitalMove. Port RN de VM.Icon (theme.jsx).
import Svg, { Path } from 'react-native-svg'
import { Theme } from '@/lib/constants'
import { ICONS, type IconName } from './icons'

interface IconProps {
  name: IconName
  size?: number
  color?: string
  stroke?: number
}

export function Icon({ name, size = 24, color = Theme.text, stroke = 2 }: IconProps) {
  const paths = ICONS[name]
  if (!paths) return null
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {paths.map((p, i) =>
        p.fill ? (
          <Path key={i} d={p.d} fill={color} />
        ) : (
          <Path
            key={i}
            d={p.d}
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap={p.cap ?? 'round'}
            strokeLinejoin="round"
          />
        ),
      )}
    </Svg>
  )
}
