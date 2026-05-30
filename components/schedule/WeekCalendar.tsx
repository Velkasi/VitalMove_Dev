// TODO: Calendrier hebdomadaire avec react-native-calendars
import { View, Text, StyleSheet } from 'react-native'
import { Colors } from '@/lib/constants'

export function WeekCalendar() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Calendrier semaine — TODO</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  text: { color: Colors.text.secondary },
})
