// TODO: Résumé de progression — séances complétées, EVA moyen, etc.
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '@/lib/constants'

export function ProgressSummary() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Résumé progression — TODO</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: Colors.bg.card, borderRadius: 12 },
  text: { color: Colors.text.secondary },
})
