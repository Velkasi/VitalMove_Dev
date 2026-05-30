// TODO: Détail des exercices d'une journée
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '@/lib/constants'

interface DayDetailProps { date: string }

export function DayDetail({ date }: DayDetailProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Journée {date} — TODO</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  text: { color: Colors.text.secondary },
})
