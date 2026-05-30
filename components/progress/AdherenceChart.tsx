// TODO: Graphique d'adhérence (chart simple ou barres)
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '@/lib/constants'

export function AdherenceChart() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Graphique adhérence — TODO</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: Colors.bg.card, borderRadius: 12 },
  text: { color: Colors.text.secondary },
})
