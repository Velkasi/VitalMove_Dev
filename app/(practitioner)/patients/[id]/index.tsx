// Fiche patient — infos, progression (streak/douleur/adhérence), programmes attribués.
import { useEffect } from 'react'
import { View, Text } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Screen, Card, Btn, Tag, Icon, IconTile, SectionLabel, Reveal, T, useFs } from '@/components/patient/vm'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { EmptyState } from '@/components/layout/EmptyState'
import { Skeleton } from '@/components/ui/Skeleton'
import { Fonts } from '@/lib/constants'
import { usePatient } from '@/hooks/usePatients'
import { usePatientPrograms } from '@/hooks/usePrograms'
import { useProgressHistory, usePatientAdherence } from '@/hooks/useProgress'
import { computeStreak, painSeries, painTrend } from '@/lib/sessionStats'
import { formatLongFrDate } from '@/lib/dateUtils'
import { logAudit } from '@/services/audit.service'
import type { PatientProgram, PatientAdherence } from '@/types/app.types'

const STATUS_LABEL: Record<string, string> = {
  active: 'Actif', paused: 'En pause', completed: 'Terminé', cancelled: 'Annulé',
}

export default function PatientDetailScreen() {
  const fs = useFs()
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const patientId = id ?? ''

  const patientQ = usePatient(patientId)
  const programsQ = usePatientPrograms(patientId)
  const historyQ = useProgressHistory(patientId)
  const adherenceQ = usePatientAdherence(patientId)

  // Journalisation RGPD : accès praticien à une fiche patient.
  useEffect(() => {
    if (patientId) void logAudit('view_patient', 'patients', patientId)
  }, [patientId])

  const streak = computeStreak(historyQ.data ?? [])
  const pain = painSeries(historyQ.data ?? [])
  const currentPain = pain.length ? pain[pain.length - 1].v : null
  const trend = painTrend(pain)
  const adherenceRows = (adherenceQ.data ?? []) as PatientAdherence[]
  const adherence = adherenceRows.length
    ? Math.round(adherenceRows.reduce((s, a) => s + (a.adherence_percent ?? 0), 0) / adherenceRows.length)
    : null

  const p = patientQ.data

  return (
    <Screen edges={['top']}>
      <Reveal>
        <ScreenHeader title={p?.full_name ?? 'Patient'} subtitle="Fiche patient" onBack={() => router.back()} />
      </Reveal>

      {/* Infos */}
      <Reveal delay={60}>
        {patientQ.isLoading ? (
          <Card><Skeleton height={80} /></Card>
        ) : p ? (
          <Card style={{ gap: 10 }}>
            {p.pathology ? (
              <Row icon="heart" label="Pathologie" value={p.pathology} fs={fs} />
            ) : null}
            {p.email ? <Row icon="chat" label="Email" value={p.email} fs={fs} /> : null}
            {p.phone ? <Row icon="phone" label="Téléphone" value={p.phone} fs={fs} /> : null}
            {p.emergency_contact_name ? (
              <Row icon="shield" label="Contact d'urgence" value={`${p.emergency_contact_name}${p.emergency_contact_phone ? ` · ${p.emergency_contact_phone}` : ''}`} fs={fs} />
            ) : null}
          </Card>
        ) : null}
      </Reveal>

      {/* Progression */}
      <Reveal delay={120}>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Mini label="Série" value={`${streak}`} unit={streak <= 1 ? 'jour' : 'jours'} fs={fs} />
          <Mini label="Douleur" value={currentPain != null ? `${currentPain}` : '—'} unit={currentPain != null ? '/10' : ''} hint={trend > 0 ? '↓' : undefined} fs={fs} />
          <Mini label="Adhérence" value={adherence != null ? `${adherence}` : '—'} unit={adherence != null ? '%' : ''} fs={fs} />
        </View>
      </Reveal>

      {/* Programmes attribués */}
      <Reveal delay={180}>
        <View>
          <SectionLabel>Programmes attribués</SectionLabel>
          {programsQ.isLoading ? (
            <Card><Skeleton height={48} /></Card>
          ) : (programsQ.data ?? []).length === 0 ? (
            <Card><EmptyState title="Aucun programme" description="Attribuez un programme pour générer le planning." /></Card>
          ) : (
            ((programsQ.data ?? []) as PatientProgram[]).map((pp) => (
              <Card key={pp.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 12 }}>
                <IconTile name="dumbbell" />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: fs(16.5), fontWeight: '600', color: T.text }}>
                    {pp.program?.title ?? 'Programme'}
                  </Text>
                  <Text style={{ fontSize: fs(14), color: T.textMuted, marginTop: 2 }}>
                    Depuis le {formatLongFrDate(new Date(pp.start_date))}
                  </Text>
                </View>
                <Tag bg={pp.status === 'active' ? T.goodSoft : T.surfaceAlt} color={pp.status === 'active' ? T.good : T.textMuted}>
                  {STATUS_LABEL[pp.status] ?? pp.status}
                </Tag>
              </Card>
            ))
          )}
        </View>
      </Reveal>

      <Reveal delay={240}>
        <Btn title="Attribuer un programme" icon="plus" variant="soft" full onPress={() => router.push('/(practitioner)/programs')} />
      </Reveal>
    </Screen>
  )
}

function Row({ icon, label, value, fs }: { icon: 'heart' | 'chat' | 'phone' | 'shield'; label: string; value: string; fs: (n: number) => number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
      <Icon name={icon} size={18} color={T.textMuted} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: fs(13), color: T.textFaint }}>{label}</Text>
        <Text style={{ fontSize: fs(15.5), color: T.text, marginTop: 1 }}>{value}</Text>
      </View>
    </View>
  )
}

function Mini({ label, value, unit, hint, fs }: { label: string; value: string; unit?: string; hint?: string; fs: (n: number) => number }) {
  return (
    <Card style={{ flex: 1, padding: 14 }}>
      <Text style={{ fontSize: fs(13), color: T.textMuted }}>{label}</Text>
      <Text style={{ fontFamily: Fonts.display, fontSize: fs(22), color: T.text, marginTop: 6 }}>
        {value}
        {unit ? <Text style={{ fontSize: fs(13), color: T.textMuted }}>{unit}</Text> : null}
        {hint ? <Text style={{ fontSize: fs(13), color: T.good }}> {hint}</Text> : null}
      </Text>
    </Card>
  )
}
