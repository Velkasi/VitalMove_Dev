// P3 — Progrès patient : série, semaine, courbe de douleur, statistiques.
import { View, Text } from 'react-native'
import {
  Screen,
  Card,
  Icon,
  StatTile,
  SectionLabel,
  Reveal,
  T,
  useFs,
} from '@/components/patient/vm'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePatientId } from '@/hooks/usePatientId'
import { useProgressHistory } from '@/hooks/useProgress'
import { useTodaySession } from '@/hooks/useSession'
import {
  computeStreak,
  weekSeries,
  painSeries,
  painTrend,
  sessionsThisMonth,
} from '@/lib/sessionStats'
import { daysBetween, todayISO } from '@/lib/dateUtils'
import type { ProgressTracking } from '@/types/app.types'

export default function PatientProgressScreen() {
  const fs = useFs()
  const patientId = usePatientId()
  const historyQ = useProgressHistory(patientId)
  const session = useTodaySession(patientId)

  const history: ProgressTracking[] = historyQ.data ?? []
  const streak = computeStreak(history)
  const week = weekSeries(history)
  const weekDone = week.filter((d) => d.done).length
  const pain = painSeries(history)
  const trend = painTrend(pain)
  const monthSessions = sessionsThisMonth(history)
  const totalValidations = history.filter((p) => p.completed_at).length
  const totalMinutes = totalValidations * 4
  const hours = Math.floor(totalMinutes / 60)
  const mins = totalMinutes % 60

  const weekNum =
    session.startDate != null
      ? Math.max(1, Math.floor(daysBetween(session.startDate, todayISO()) / 7) + 1)
      : null

  if (historyQ.isLoading) {
    return (
      <Screen>
        <Card><Skeleton height={90} /></Card>
        <Card><Skeleton height={120} /></Card>
        <Card><Skeleton height={160} /></Card>
      </Screen>
    )
  }

  return (
    <Screen>
      <Reveal>
        <View>
          <Text style={{ fontSize: fs(28), fontWeight: '700', color: T.text }}>Vos progrès</Text>
          {weekNum ? (
            <Text style={{ fontSize: fs(15.5), color: T.textMuted, marginTop: 2 }}>
              Semaine {weekNum}{session.durationWeeks ? ` sur ${session.durationWeeks}` : ''}
            </Text>
          ) : null}
        </View>
      </Reveal>

      {/* Série */}
      <Reveal delay={60}>
        <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <View
            style={{
              width: 70,
              height: 70,
              borderRadius: 999,
              backgroundColor: T.soft,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="flame" size={34} color="#C98A5C" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: fs(26), fontWeight: '700', color: T.text }}>
              {streak} {streak <= 1 ? 'jour' : 'jours'}
            </Text>
            <Text style={{ fontSize: fs(15), color: T.textMuted, marginTop: 2, lineHeight: fs(21) }}>
              de séances d'affilée. Continuez, vous faites du beau travail !
            </Text>
          </View>
        </Card>
      </Reveal>

      {/* Cette semaine */}
      <Reveal delay={120}>
        <Card>
          <SectionLabel>Cette semaine</SectionLabel>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
            {week.map((day, i) => (
              <View key={i} style={{ alignItems: 'center', gap: 8 }}>
                <View
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    backgroundColor: day.done ? T.good : T.surfaceSunk,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: day.isToday ? 2 : 0,
                    borderColor: T.primary,
                  }}
                >
                  {day.done ? (
                    <Icon name="check" size={18} color="#FFFFFF" />
                  ) : (
                    <Text style={{ fontSize: fs(13), color: T.textMuted, fontWeight: '600' }}>{day.d}</Text>
                  )}
                </View>
              </View>
            ))}
          </View>
          <Text style={{ fontSize: fs(14.5), color: T.textMuted, marginTop: 14 }}>
            {weekDone} séance{weekDone > 1 ? 's' : ''} réalisée{weekDone > 1 ? 's' : ''} sur 7
          </Text>
        </Card>
      </Reveal>

      {/* Courbe de douleur */}
      <Reveal delay={180}>
        <Card>
          <SectionLabel>Évolution de la douleur</SectionLabel>
          {pain.length === 0 ? (
            <Text style={{ fontSize: fs(15), color: T.textMuted, marginTop: 4 }}>
              Vos retours de douleur apparaîtront ici après vos premières séances.
            </Text>
          ) : (
            <>
              <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 120, gap: 8 }}>
                {pain.map((p, i) => (
                  <View key={i} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
                    <View style={{ flex: 1, width: '100%', justifyContent: 'flex-end' }}>
                      <View
                        style={{
                          height: `${Math.max(6, (p.v / 10) * 100)}%`,
                          borderRadius: 8,
                          backgroundColor: T.primary,
                        }}
                      />
                    </View>
                    <Text style={{ fontSize: fs(12), color: T.textMuted }}>{p.d}</Text>
                  </View>
                ))}
              </View>
              {trend > 0 && (
                <Text style={{ fontSize: fs(14.5), color: T.good, fontWeight: '600', marginTop: 12 }}>
                  Douleur en baisse de {trend} point{trend > 1 ? 's' : ''}
                </Text>
              )}
            </>
          )}
        </Card>
      </Reveal>

      {/* Statistiques */}
      <Reveal delay={240}>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <StatTile icon="dumbbell" value={`${monthSessions}`} label="séances ce mois" />
          <StatTile icon="clock" value={`${hours}h ${mins.toString().padStart(2, '0')}`} label="d'exercices" />
        </View>
      </Reveal>
    </Screen>
  )
}
