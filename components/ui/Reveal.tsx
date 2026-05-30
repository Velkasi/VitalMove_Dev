// Reveal — montée + fondu à l'apparition, en cascade via `delay`.
// Port RN de VM.Reveal (theme.jsx). No-op si reduce-motion (AccessibilityInfo).
import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  AccessibilityInfo,
  Animated,
  type StyleProp,
  type ViewStyle,
} from 'react-native'

interface RevealProps {
  children: ReactNode
  delay?: number
  y?: number
  style?: StyleProp<ViewStyle>
}

export function Reveal({ children, delay = 0, y = 14, style }: RevealProps) {
  const progress = useRef(new Animated.Value(0)).current
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    let cancelled = false
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (cancelled) return
      if (enabled) {
        setReduceMotion(true)
        progress.setValue(1)
        return
      }
      const id = setTimeout(() => {
        Animated.timing(progress, {
          toValue: 1,
          duration: 600,
          delay,
          useNativeDriver: true,
        }).start()
      }, 30)
      // cleanup du timer rattaché au cancelled-guard
      return () => clearTimeout(id)
    })
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      if (enabled) {
        setReduceMotion(true)
        progress.setValue(1)
      }
    })
    return () => {
      cancelled = true
      sub.remove()
    }
  }, [progress, delay])

  if (reduceMotion) {
    return <Animated.View style={style}>{children}</Animated.View>
  }

  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [y, 0],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  )
}
