// TODO: Skeleton loading avec Reanimated
import { View, StyleSheet } from 'react-native'
import { Colors, BorderRadius } from '@/lib/constants'

interface SkeletonProps {
  width?: number | string
  height?: number
  borderRadius?: number
}

export function Skeleton({ width = '100%', height = 16, borderRadius = BorderRadius.sm }: SkeletonProps) {
  return (
    <View
      style={[
        styles.skeleton,
        { width: width as number, height, borderRadius },
      ]}
    />
  )
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: Colors.bg.input,
  },
})
