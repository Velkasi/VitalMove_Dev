// TODO: Formulaire création/édition programme
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '@/lib/constants'

export function ProgramForm() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Formulaire programme — TODO</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  text: { color: Colors.text.secondary },
})
