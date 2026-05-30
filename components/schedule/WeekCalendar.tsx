// Bande hebdomadaire (lun→dim) : marque les jours avec séance, sélection d'un jour.
import { View, Text, Pressable } from 'react-native'
import { T } from '@/components/patient/vm'
import { Fonts } from '@/lib/constants'

const LABELS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']
const isoDate = (d: Date) => d.toISOString().split('T')[0]

interface WeekCalendarProps {
  weekStart: Date // lundi
  sessionDates: Set<string> // YYYY-MM-DD avec séance
  selected: string
  onSelect: (date: string) => void
}

export function WeekCalendar({ weekStart, sessionDates, selected, onSelect }: WeekCalendarProps) {
  const today = isoDate(new Date())
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {LABELS.map((label, i) => {
        const d = new Date(weekStart.getTime() + i * 86400000)
        const key = isoDate(d)
        const hasSession = sessionDates.has(key)
        const active = key === selected
        const isToday = key === today
        return (
          <Pressable
            key={i}
            onPress={() => onSelect(key)}
            accessibilityRole="button"
            style={{
              flex: 1,
              alignItems: 'center',
              paddingVertical: 10,
              borderRadius: 16,
              backgroundColor: active ? T.primary : T.surface,
              borderWidth: 1,
              borderColor: active ? T.primary : T.border,
            }}
          >
            <Text style={{ fontSize: 12, color: active ? T.on : T.textMuted, fontFamily: Fonts.bodyMedium }}>{label}</Text>
            <Text style={{ fontFamily: Fonts.display, fontSize: 18, color: active ? T.on : isToday ? T.deep : T.text, marginTop: 2 }}>
              {d.getDate()}
            </Text>
            <View
              style={{
                width: 6, height: 6, borderRadius: 999, marginTop: 4,
                backgroundColor: hasSession ? (active ? T.on : T.primary) : 'transparent',
              }}
            />
          </Pressable>
        )
      })}
    </View>
  )
}
