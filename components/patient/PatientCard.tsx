// TODO: Carte patient avec indicateur d'adhérence
import { View, Text, StyleSheet } from 'react-native'
import type { Patient } from '@/types/app.types'
import { Colors } from '@/lib/constants'

interface PatientCardProps { patient: Patient }

export function PatientCard({ patient }: PatientCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{patient.full_name}</Text>
      {patient.pathology && <Text style={styles.sub}>{patient.pathology}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  card: { padding: 12, backgroundColor: Colors.bg.card, borderRadius: 12, marginBottom: 8 },
  name: { color: Colors.text.primary, fontWeight: '600' },
  sub: { color: Colors.text.secondary, fontSize: 13, marginTop: 2 },
})
