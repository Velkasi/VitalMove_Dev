// TODO: Carte programme avec résumé
import { View, Text, StyleSheet } from 'react-native'
import type { Program } from '@/types/app.types'
import { Colors } from '@/lib/constants'

interface ProgramCardProps { program: Program }

export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{program.title}</Text>
      {program.objective && <Text style={styles.sub}>{program.objective}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  card: { padding: 12, backgroundColor: Colors.bg.card, borderRadius: 12, marginBottom: 8 },
  title: { color: Colors.text.primary, fontWeight: '600' },
  sub: { color: Colors.text.secondary, fontSize: 13, marginTop: 2 },
})
