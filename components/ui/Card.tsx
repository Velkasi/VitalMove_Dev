// Card — surface arrondie 26, ombre douce. Port RN de VM.Card (theme.jsx).
import type { ReactNode } from 'react'
import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native'
import { Theme } from '@/lib/constants'

interface CardProps {
  children: ReactNode
  style?: StyleProp<ViewStyle>
  onPress?: () => void
  raised?: boolean
  sunk?: boolean
  padded?: boolean
}

export function Card({
  children,
  style,
  onPress,
  raised = true,
  sunk = false,
  padded = true,
}: CardProps) {
  const base: StyleProp<ViewStyle> = [
    styles.card,
    { backgroundColor: sunk ? Theme.surfaceSunk : Theme.surface },
    padded && styles.padded,
    raised && !sunk && styles.raised,
    style,
  ]

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [base, pressed && styles.pressed]}
      >
        {children}
      </Pressable>
    )
  }
  return <View style={base}>{children}</View>
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 26,
    borderWidth: 1,
    borderColor: Theme.border,
  },
  padded: { padding: 18 },
  raised: {
    shadowColor: '#385644',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  pressed: { opacity: 0.92, transform: [{ scale: 0.99 }] },
})
