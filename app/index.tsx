import { View, Text, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Theme, BorderRadius, Spacing, FontSize } from '@/lib/constants'

// Écran de démarrage provisoire (base propre). Sera remplacé par l'app patient /
// le demo design system lors de la reconstruction via /goal (Goal 1 → Goal 3).
export default function Index() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.kicker}>VitalMove</Text>
        <Text style={styles.title}>Base propre prête</Text>
        <Text style={styles.body}>
          Fondation design system, spec et 5 goals en place.{'\n'}
          Lance le Goal 1 via /goal pour démarrer la reconstruction.
        </Text>
        <View style={styles.swatches}>
          <View style={[styles.swatch, { backgroundColor: Theme.primary }]} />
          <View style={[styles.swatch, { backgroundColor: Theme.deep }]} />
          <View style={[styles.swatch, { backgroundColor: Theme.soft }]} />
          <View style={[styles.swatch, { backgroundColor: Theme.good }]} />
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Theme.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  card: {
    backgroundColor: Theme.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Theme.border,
    padding: Spacing.xl,
    gap: Spacing.md,
    width: '100%',
    maxWidth: 420,
  },
  kicker: {
    fontSize: FontSize.sm,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: Theme.primary,
    fontWeight: '700',
  },
  title: { fontSize: FontSize['2xl'], fontWeight: '700', color: Theme.text },
  body: { fontSize: FontSize.md, color: Theme.textMuted, lineHeight: 24 },
  swatches: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.sm },
  swatch: { width: 40, height: 40, borderRadius: BorderRadius.full },
})
