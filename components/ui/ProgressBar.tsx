import { View, StyleSheet } from 'react-native'
import { Colors, BorderRadius } from '@/lib/constants'

interface ProgressBarProps {
  value: number // 0-100
  height?: number
  color?: string
}

export function ProgressBar({ value, height = 8, color = Colors.primary[500] }: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value))
  return (
    <View style={[styles.track, { height }]}>
      <View style={[styles.fill, { width: `${clampedValue}%`, backgroundColor: color, height }]} />
    </View>
  )
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: Colors.bg.input,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    borderRadius: BorderRadius.full,
  },
})
