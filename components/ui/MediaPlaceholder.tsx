// MediaPlaceholder — zone média rayée (vidéo démo). Port RN de VM.MediaPlaceholder.
// Les bandes diagonales du web (repeating-linear-gradient) sont rendues via un Pattern SVG.
import type { ReactNode } from 'react'
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native'
import Svg, { Defs, Line, Pattern, Rect } from 'react-native-svg'
import { Theme } from '@/lib/constants'

interface MediaPlaceholderProps {
  label?: string
  height?: number
  radius?: number
  children?: ReactNode
  style?: StyleProp<ViewStyle>
}

export function MediaPlaceholder({
  label = 'vidéo démo',
  height = 200,
  radius = 22,
  children,
  style,
}: MediaPlaceholderProps) {
  return (
    <View style={[styles.base, { height, borderRadius: radius }, style]}>
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
        <Defs>
          <Pattern
            id="vm-stripes"
            patternUnits="userSpaceOnUse"
            width={28}
            height={28}
            patternTransform="rotate(45)"
          >
            <Rect width={28} height={28} fill={Theme.surfaceAlt} />
            <Line x1={0} y1={0} x2={0} y2={28} stroke={Theme.surfaceSunk} strokeWidth={14} />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#vm-stripes)" />
      </Svg>
      <View style={styles.center}>{children}</View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{label.toUpperCase()}</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Theme.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: { alignItems: 'center', justifyContent: 'center' },
  badge: {
    position: 'absolute',
    bottom: 10,
    left: 12,
    backgroundColor: Theme.surface,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 11,
    letterSpacing: 0.5,
    color: Theme.textFaint,
    fontFamily: 'monospace',
  },
})
