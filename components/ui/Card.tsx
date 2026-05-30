import { View, StyleSheet, type ViewProps } from 'react-native'
import { Colors, BorderRadius, Spacing } from '@/lib/constants'

interface CardProps extends ViewProps {
  padding?: number
}

export function Card({ children, style, padding = Spacing.md, ...props }: CardProps) {
  return (
    <View style={[styles.card, { padding }, style]} {...props}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.bg.card,
    borderRadius: BorderRadius.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
})
