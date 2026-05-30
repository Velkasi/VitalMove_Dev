// TODO: Formulaire création patient
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '@/lib/constants'

export function PatientForm() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Formulaire patient — TODO</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  text: { color: Colors.text.secondary },
})
