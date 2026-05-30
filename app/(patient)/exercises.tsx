// P2 — Liste des exercices de la séance du jour.
import { View, Text } from 'react-native'
import { useRouter } from 'expo-router'
import { Screen, Card, Btn, Tag, Icon, Reveal, T, useFs } from '@/components/patient/vm'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePatientId } from '@/hooks/usePatientId'
import { useTodaySession, type SessionExercise } from '@/hooks/useSession'
import { daysBetween, todayISO } from '@/lib/dateUtils'

export default function ExercisesScreen() {
  const fs = useFs()
  const router = useRouter()
  const patientId = usePatientId()
  const s = useTodaySession(patientId)

  const week =
    s.startDate != null ? Math.max(1, Math.floor(daysBetween(s.startDate, todayISO()) / 7) + 1) : null

  const open = (pe: SessionExercise) => router.push(`/(patient)/exercise/${pe.programExerciseId}`)
  const startAll = () => {
    const first = s.exercises.find((e) => !e.done) ?? s.exercises[0]
    if (first) open(first)
  }

  return (
    <Screen>
      <Reveal>
        <View>
          <Tag icon="dumbbell">
            {s.programTitle}{week ? ` · Semaine ${week}${s.durationWeeks ? `/${s.durationWeeks}` : ''}` : ''}
          </Tag>
          <Text style={{ fontSize: fs(28), fontWeight: '700', color: T.text, marginTop: 12 }}>Vos exercices</Text>
          <Text style={{ fontSize: fs(15.5), color: T.textMuted, marginTop: 2 }}>
            {s.doneCount}/{s.total} terminés aujourd'hui
          </Text>
        </View>
      </Reveal>

      {s.isLoading ? (
        <>
          <Card><Skeleton height={96} /></Card>
          <Card><Skeleton height={96} /></Card>
          <Card><Skeleton height={96} /></Card>
        </>
      ) : s.total === 0 ? (
        <Card>
          <Text style={{ fontSize: fs(16), color: T.textMuted, lineHeight: fs(24) }}>
            Aucun exercice pour aujourd'hui. Profitez de votre journée de repos 🌿
          </Text>
        </Card>
      ) : (
        s.exercises.map((ex, i) => (
          <Reveal key={ex.programExerciseId} delay={60 + i * 50}>
            <Card onPress={() => open(ex)} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              {/* Vignette */}
              <View
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 18,
                  backgroundColor: T.surfaceSunk,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <View
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 999,
                    backgroundColor: T.surface,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name="play" size={18} color={T.primary} />
                </View>
                {ex.done && (
                  <View
                    style={{
                      position: 'absolute',
                      top: -4,
                      right: -4,
                      width: 24,
                      height: 24,
                      borderRadius: 999,
                      backgroundColor: T.good,
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderWidth: 2,
                      borderColor: T.surface,
                    }}
                  >
                    <Icon name="check" size={14} color="#FFFFFF" />
                  </View>
                )}
              </View>

              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: fs(18.5), fontWeight: '700', color: T.text }}>{ex.name}</Text>
                <Text style={{ fontSize: fs(14.5), color: T.textMuted, marginTop: 3 }}>
                  {ex.zone ? `${ex.zone} · ` : ''}
                  {ex.reps > 0 ? `${ex.sets}×${ex.reps}` : ex.hold > 0 ? `${ex.sets}×${ex.hold}s` : `${ex.sets} série${ex.sets > 1 ? 's' : ''}`}
                </Text>
              </View>
              <Icon name="chevronR" size={fs(20)} color={T.textFaint} />
            </Card>
          </Reveal>
        ))
      )}

      {s.total > 0 && (
        <Reveal delay={120}>
          <Btn title="Démarrer toute la séance" full icon="play" onPress={startAll} />
        </Reveal>
      )}
    </Screen>
  )
}
