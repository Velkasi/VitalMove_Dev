import { View, Text, StyleSheet } from 'react-native'
import { Colors, BorderRadius, FontSize } from '@/lib/constants'

type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral'

interface BadgeProps {
  label: string
  variant?: BadgeVariant
}

const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
  success: { bg: Colors.primary[100], text: Colors.primary[900] },
  warning: { bg: '#FEF3E8', text: Colors.status.warning },
  error: { bg: '#FDECEA', text: Colors.status.error },
  info: { bg: Colors.accent[100], text: Colors.accent[500] },
  neutral: { bg: Colors.bg.input, text: Colors.text.secondary },
}

export function Badge({ label, variant = 'neutral' }: BadgeProps) {
  const { bg, text } = variantColors[variant]
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={[styles.label, { color: text }]}>{label}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  label: { fontSize: FontSize.xs, fontWeight: '600' },
})
