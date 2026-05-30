// TODO: Widget affichage taux d'adhérence patient
import { View, Text, StyleSheet } from 'react-native'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { adherenceColor } from '@/lib/formatters'
import { Colors } from '@/lib/constants'

interface AdherenceWidgetProps { percent: number }

export function AdherenceWidget({ percent }: AdherenceWidgetProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Adhérence : {percent}%</Text>
      <ProgressBar value={percent} color={adherenceColor(percent)} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  label: { color: Colors.text.secondary, fontSize: 13 },
})
