// P1 — Accueil patient. En-tête, hero "Séance du jour" (Ring), stats série/douleur,
// médicament à prendre, prochain rendez-vous, bouton "Besoin d'aide ?".
import { useState } from 'react'
import { View, Text, Pressable } from 'react-native'
import { useRouter } from 'expo-router'
import {
  Screen,
  Card,
  Btn,
  IconBtn,
  Ring,
  Tag,
  Icon,
  IconTile,
  SectionLabel,
  Reveal,
  T,
  useFs,
} from '@/components/patient/vm'
import { Fonts } from '@/lib/constants'
import { EmergencySheet } from '@/components/patient/EmergencySheet'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePatientId } from '@/hooks/usePatientId'
import { usePatient } from '@/hooks/usePatients'
import { usePractitioner } from '@/hooks/usePractitioner'
import { useMedications } from '@/hooks/useMedications'
import { useUpcomingAppointment } from '@/hooks/useAppointments'
import { useProgressHistory } from '@/hooks/useProgress'
import { useTodaySession } from '@/hooks/useSession'
import { computeStreak, painSeries, painTrend } from '@/lib/sessionStats'
import { formatLongFrDate, formatTime, greeting, firstName, todayISO } from '@/lib/dateUtils'

export default function PatientHomeScreen() {
  const fs = useFs()
  const router = useRouter()
  const patientId = usePatientId()
  const [sosOpen, setSosOpen] = useState(false)

  const patientQ = usePatient(patientId)
  const session = useTodaySession(patientId)
  const medsQ = useMedications(patientId)
  const apptQ = useUpcomingAppointment(patientId)
  const historyQ = useProgressHistory(patientId)
  const practitionerQ = usePractitioner(patientQ.data?.practitioner_id)

  const name = firstName(patientQ.data?.full_name) || ''
  const streak = computeStreak(historyQ.data ?? [])
  const pain = painSeries(historyQ.data ?? [])
  const currentPain = pain.length ? pain[pain.length - 1].v : null
  const trend = painTrend(pain)

  const today = todayISO()
  const meds = medsQ.data ?? []
  const nextMed = meds.find((m) => !(m.intakes ?? []).some((i) => i.intake_date === today))

  const { doneCount, total, progress, totalMinutes, programTitle, exercises } = session
  const firstPending = exercises.find((e) => !e.done) ?? exercises[0]
  const ctaLabel =
    doneCount === 0 ? 'Commencer la séance' : doneCount < total ? 'Reprendre la séance' : 'Revoir la séance'

  const startSession = () => {
    if (firstPending) router.push(`/(patient)/exercise/${firstPending.programExerciseId}`)
  }

  return (
    <Screen>
      {/* En-tête */}
      <Reveal>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: fs(13.5), color: T.textMuted, marginBottom: 2 }}>{formatLongFrDate()}</Text>
            <Text style={{ fontFamily: Fonts.display, fontSize: fs(28), color: T.text, letterSpacing: -0.4 }}>
              {greeting()}{name ? `, ${name}` : ''}
            </Text>
          </View>
          <IconBtn name="user" label="Mon profil" onPress={() => router.push('/(patient)/profile')} />
        </View>
      </Reveal>

      {/* Hero — Séance du jour */}
      <Reveal delay={60}>
        {session.isLoading ? (
          <Card>
            <Skeleton height={20} width={140} />
            <View style={{ height: 12 }} />
            <Skeleton height={76} width={76} borderRadius={999} />
            <View style={{ height: 16 }} />
            <Skeleton height={52} />
          </Card>
        ) : total === 0 ? (
          <Card>
            <Tag icon="leaf">Séance du jour</Tag>
            <Text style={{ fontSize: fs(18), color: T.textMuted, marginTop: 14, lineHeight: fs(26) }}>
              Aucun programme actif pour le moment. Votre kinésithérapeute vous en attribuera un prochainement.
            </Text>
          </Card>
        ) : (
          <Card>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Tag icon="leaf">Séance du jour</Tag>
              <Text style={{ fontSize: fs(13.5), color: T.textMuted }}>≈ {totalMinutes} min</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18, marginTop: 16 }}>
              <Ring value={progress} size={84} stroke={9} color={progress >= 1 ? T.good : T.primary}>
                <Text style={{ fontFamily: Fonts.display, fontSize: fs(22), color: T.text }}>
                  {Math.round(progress * 100)}%
                </Text>
              </Ring>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: Fonts.display, fontSize: fs(20), color: T.text, letterSpacing: -0.2 }}>
                  {doneCount} sur {total} exercices
                </Text>
                <Text style={{ fontSize: fs(14.5), color: T.textMuted, marginTop: 2 }}>{programTitle}</Text>
              </View>
            </View>
            <View style={{ height: 16 }} />
            <Btn title={ctaLabel} full icon="play" onPress={startSession} />
          </Card>
        )}
      </Reveal>

      {/* Stats série / douleur */}
      <Reveal delay={120}>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Card style={{ flex: 1 }}>
            <IconTile name="flame" bg={T.faint} color="#C98A5C" size={40} />
            <Text style={{ fontFamily: Fonts.display, fontSize: fs(26), color: T.text, marginTop: 10 }}>
              {streak} {streak <= 1 ? 'jour' : 'jours'}
            </Text>
            <Text style={{ fontSize: fs(13.5), color: T.textMuted }}>Série en cours</Text>
          </Card>
          <Card style={{ flex: 1 }}>
            <IconTile name="heart" bg={T.faint} color={T.danger} size={40} />
            <Text style={{ fontFamily: Fonts.display, fontSize: fs(26), color: T.text, marginTop: 10 }}>
              {currentPain != null ? `${currentPain}/10` : '—'}
            </Text>
            <Text style={{ fontSize: fs(13.5), color: T.textMuted }}>
              Douleur{trend > 0 ? ' ↓ en baisse' : ''}
            </Text>
          </Card>
        </View>
      </Reveal>

      {/* Aujourd'hui */}
      <Reveal delay={180}>
        <View>
          <SectionLabel>Aujourd'hui</SectionLabel>

          {/* Médicament */}
          {medsQ.isLoading ? (
            <Card><Skeleton height={48} /></Card>
          ) : nextMed ? (
            <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <IconTile name="pill" />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: fs(16.5), fontWeight: '700', color: T.text }}>
                  {nextMed.name}{nextMed.dose ? ` · ${nextMed.dose}` : ''}
                </Text>
                <Text style={{ fontSize: fs(14), color: T.textMuted, marginTop: 2 }}>
                  {nextMed.schedule_time ? `Prochaine prise à ${nextMed.schedule_time}` : 'À prendre aujourd\'hui'}
                </Text>
              </View>
              {nextMed.schedule_time ? <Tag>{nextMed.schedule_time}</Tag> : null}
            </Card>
          ) : meds.length > 0 ? (
            <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <IconTile name="check" bg={T.goodSoft} color={T.good} />
              <Text style={{ fontSize: fs(16), color: T.text, fontWeight: '600' }}>
                Tous vos médicaments sont pris 👍
              </Text>
            </Card>
          ) : null}

          {/* Rendez-vous */}
          {apptQ.data ? (
            <Card
              onPress={() => router.push('/(patient)/profile')}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 12 }}
            >
              <IconTile name="calendar" bg={T.goodSoft} color={T.good} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: fs(16.5), fontWeight: '700', color: T.text }}>
                  Séance avec {firstName(practitionerQ.data?.full_name) || 'votre kiné'}
                </Text>
                <Text style={{ fontSize: fs(14), color: T.textMuted, marginTop: 2 }}>
                  {formatLongFrDate(new Date(apptQ.data.scheduled_at))} · {formatTime(apptQ.data.scheduled_at)}
                </Text>
              </View>
              <Icon name="chevronR" size={fs(20)} color={T.textFaint} />
            </Card>
          ) : null}
        </View>
      </Reveal>

      {/* Besoin d'aide */}
      <Reveal delay={240}>
        <Pressable
          onPress={() => setSosOpen(true)}
          accessibilityRole="button"
          style={({ pressed }) => ({
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            paddingVertical: 14,
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              backgroundColor: T.dangerSoft,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="phone" size={22} color={T.danger} />
          </View>
          <Text style={{ fontSize: fs(16), fontWeight: '600', color: T.danger }}>Besoin d'aide ?</Text>
        </Pressable>
      </Reveal>

      <EmergencySheet
        visible={sosOpen}
        onClose={() => setSosOpen(false)}
        contactName={patientQ.data?.emergency_contact_name}
        contactPhone={patientQ.data?.emergency_contact_phone}
      />
    </Screen>
  )
}
