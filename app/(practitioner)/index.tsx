// TODO: Dashboard praticien — liste des patients
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '@/lib/constants'

export default function PractitionerDashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Dashboard praticien — TODO</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.bg.main },
  text: { color: Colors.text.secondary },
})
