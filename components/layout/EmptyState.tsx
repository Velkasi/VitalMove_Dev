import { View, Text, StyleSheet } from 'react-native'
import { Colors, Spacing, FontSize } from '@/lib/constants'

interface EmptyStateProps {
  title: string
  description?: string
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {description && <Text style={styles.description}>{description}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.xl },
  title: { fontSize: FontSize.lg, fontWeight: '600', color: Colors.text.primary, textAlign: 'center' },
  description: { fontSize: FontSize.sm, color: Colors.text.secondary, textAlign: 'center', marginTop: Spacing.sm },
})
