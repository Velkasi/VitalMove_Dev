// Détail d'un programme + attribution à un patient (génère le planning) + suppression.
import { useState } from 'react'
import { View, Text, Pressable, Alert } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Screen, Card, Btn, Tag, Icon, SectionLabel, Reveal, T, useFs } from '@/components/patient/vm'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Skeleton } from '@/components/ui/Skeleton'
import { Toast } from '@/components/ui/Toast'
import { Fonts } from '@/lib/constants'
import { useProgram, useDeleteProgram, useAssignProgram } from '@/hooks/usePrograms'
import { usePatients } from '@/hooks/usePatients'
import type { Patient, ProgramExerciseDetail } from '@/types/app.types'

const isoDate = (d: Date) => d.toISOString().split('T')[0]
const DATE_CHOICES: { label: string; offset: number }[] = [
  { label: "Aujourd'hui", offset: 0 },
  { label: 'Demain', offset: 1 },
  { label: 'Dans 1 sem.', offset: 7 },
]

export default function ProgramDetailScreen() {
  const fs = useFs()
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const programId = id ?? ''

  const programQ = useProgram(programId)
  const patientsQ = usePatients()
  const assign = useAssignProgram()
  const deleteProgram = useDeleteProgram()

  const [patientId, setPatientId] = useState<string | null>(null)
  const [dateOffset, setDateOffset] = useState(0)

  const program = programQ.data
  const exercises = [...(program?.program_exercises ?? [])].sort(
    (a: ProgramExerciseDetail, b: ProgramExerciseDetail) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
  )
  const patients: Patient[] = patientsQ.data ?? []

  async function handleAssign() {
    if (!patientId) {
      Toast.show({ type: 'error', text1: 'Choisissez un patient' })
      return
    }
    const startDate = isoDate(new Date(Date.now() + dateOffset * 86400000))
    try {
      const { sessions } = await assign.mutateAsync({ patientId, programId, startDate })
      Toast.show({ type: 'success', text1: 'Programme attribué', text2: `${sessions} séance${sessions > 1 ? 's' : ''} planifiée${sessions > 1 ? 's' : ''}.` })
      router.push(`/(practitioner)/patients/${patientId}`)
    } catch (err) {
      Toast.show({ type: 'error', text1: 'Attribution impossible', text2: err instanceof Error ? err.message : undefined })
    }
  }

  function handleDelete() {
    Alert.alert('Supprimer le programme', 'Cette action est définitive.', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer', style: 'destructive',
        onPress: async () => {
          try {
            await deleteProgram.mutateAsync(programId)
            Toast.show({ type: 'success', text1: 'Programme supprimé' })
            router.back()
          } catch (err) {
            Toast.show({ type: 'error', text1: 'Suppression impossible', text2: err instanceof Error ? err.message : undefined })
          }
        },
      },
    ])
  }

  return (
    <Screen edges={['top']}>
      <Reveal>
        <ScreenHeader title={program?.title ?? 'Programme'} subtitle="Programme" onBack={() => router.back()} />
      </Reveal>

      {programQ.isLoading ? (
        <Card><Skeleton height={120} /></Card>
      ) : (
        <>
          <Reveal delay={60}>
            <Card style={{ gap: 8 }}>
              {program?.objective ? <Text style={{ fontSize: fs(15.5), color: T.text, lineHeight: fs(22) }}>{program.objective}</Text> : null}
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
                {program?.duration_weeks ? <Tag>{program.duration_weeks} semaines</Tag> : null}
                {program?.frequency_per_week ? <Tag>{program.frequency_per_week}×/semaine</Tag> : null}
              </View>
            </Card>
          </Reveal>

          <Reveal delay={120}>
            <View>
              <SectionLabel>Exercices ({exercises.length})</SectionLabel>
              <View style={{ gap: 10 }}>
                {exercises.map((pe, i) => (
                  <Card key={pe.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={{ width: 28, height: 28, borderRadius: 999, backgroundColor: T.faint, alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ fontFamily: Fonts.bodySemibold, fontSize: fs(14), color: T.deep }}>{i + 1}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: fs(15.5), fontWeight: '600', color: T.text }} numberOfLines={1}>
                        {pe.exercises?.title ?? 'Exercice'}
                      </Text>
                      <Text style={{ fontSize: fs(13), color: T.textMuted }}>
                        {[pe.sets ? `${pe.sets} séries` : null, pe.repetitions ? `${pe.repetitions} rép.` : null, pe.hold_seconds ? `${pe.hold_seconds}s maintien` : null].filter(Boolean).join(' · ')}
                      </Text>
                    </View>
                  </Card>
                ))}
              </View>
            </View>
          </Reveal>

          {/* Attribution */}
          <Reveal delay={180}>
            <View>
              <SectionLabel>Attribuer à un patient</SectionLabel>
              <Card style={{ gap: 14 }}>
                {patients.length === 0 ? (
                  <Text style={{ fontSize: fs(15), color: T.textMuted }}>Aucun patient. Invitez-en un d'abord.</Text>
                ) : (
                  <>
                    <View style={{ gap: 8 }}>
                      {patients.map((p) => {
                        const active = p.id === patientId
                        return (
                          <Pressable
                            key={p.id}
                            onPress={() => setPatientId(p.id)}
                            accessibilityRole="button"
                            style={{
                              flexDirection: 'row', alignItems: 'center', gap: 10,
                              paddingVertical: 12, paddingHorizontal: 14, borderRadius: 14,
                              backgroundColor: active ? T.faint : T.surfaceAlt,
                              borderWidth: 1, borderColor: active ? T.primary : 'transparent',
                            }}
                          >
                            <Icon name={active ? 'check' : 'user'} size={18} color={active ? T.primary : T.textMuted} />
                            <Text style={{ flex: 1, fontSize: fs(15.5), fontWeight: '600', color: T.text }}>{p.full_name}</Text>
                          </Pressable>
                        )
                      })}
                    </View>

                    <View>
                      <Text style={{ fontFamily: Fonts.bodySemibold, fontSize: 13.5, color: T.textMuted, marginBottom: 8 }}>Début</Text>
                      <View style={{ flexDirection: 'row', gap: 8 }}>
                        {DATE_CHOICES.map((c) => {
                          const active = c.offset === dateOffset
                          return (
                            <Pressable
                              key={c.offset}
                              onPress={() => setDateOffset(c.offset)}
                              style={{ flex: 1, paddingVertical: 10, borderRadius: 999, alignItems: 'center', backgroundColor: active ? T.primary : T.surfaceAlt }}
                            >
                              <Text style={{ fontFamily: Fonts.bodyMedium, fontSize: fs(13.5), color: active ? T.on : T.textMuted }}>{c.label}</Text>
                            </Pressable>
                          )
                        })}
                      </View>
                    </View>

                    <Btn title={assign.isPending ? 'Attribution…' : 'Attribuer le programme'} icon="arrowR" full disabled={assign.isPending} onPress={handleAssign} />
                  </>
                )}
              </Card>
            </View>
          </Reveal>

          <Reveal delay={240}>
            <Btn title="Supprimer le programme" variant="ghost" full icon="x" onPress={handleDelete} />
          </Reveal>
        </>
      )}
    </Screen>
  )
}
