// TODO: Header d'écran avec titre + actions optionnelles
import { View, Text, StyleSheet } from 'react-native'
import { Colors, Spacing, FontSize } from '@/lib/constants'

interface ScreenHeaderProps {
  title: string
  subtitle?: string
}

export function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm },
  title: { fontSize: FontSize['2xl'], fontWeight: '700', color: Colors.text.primary },
  subtitle: { fontSize: FontSize.sm, color: Colors.text.secondary, marginTop: 2 },
})
