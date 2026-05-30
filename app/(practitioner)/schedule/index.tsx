// Planning hebdomadaire praticien : patient + semaine + séances du jour sélectionné.
import { useState } from 'react'
import { View, Text, Pressable, ScrollView } from 'react-native'
import { Screen, Card, Icon, IconBtn, SectionLabel, Reveal, T, useFs } from '@/components/patient/vm'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { EmptyState } from '@/components/layout/EmptyState'
import { WeekCalendar } from '@/components/schedule/WeekCalendar'
import { Skeleton } from '@/components/ui/Skeleton'
import { Fonts } from '@/lib/constants'
import { usePatients } from '@/hooks/usePatients'
import { useSchedule } from '@/hooks/useSchedule'
import { formatLongFrDate } from '@/lib/dateUtils'
import type { Patient, ScheduleEntry } from '@/types/app.types'

const isoDate = (d: Date) => d.toISOString().split('T')[0]
function mondayOf(offsetWeeks: number): Date {
  const base = new Date()
  base.setHours(0, 0, 0, 0)
  base.setDate(base.getDate() + offsetWeeks * 7)
  const dow = (base.getDay() + 6) % 7
  return new Date(base.getTime() - dow * 86400000)
}

export default function ScheduleScreen() {
  const fs = useFs()
  const patientsQ = usePatients()
  const patients: Patient[] = patientsQ.data ?? []

  const [patientId, setPatientId] = useState<string | null>(null)
  const [weekOffset, setWeekOffset] = useState(0)
  const [selected, setSelected] = useState(isoDate(new Date()))

  const activePatientId = patientId ?? patients[0]?.id ?? ''
  const weekStart = mondayOf(weekOffset)
  const weekEnd = new Date(weekStart.getTime() + 6 * 86400000)

  const scheduleQ = useSchedule(activePatientId, isoDate(weekStart), isoDate(weekEnd))
  const entries: ScheduleEntry[] = scheduleQ.data ?? []
  const sessionDates = new Set(entries.filter((e) => !e.is_rest_day).map((e) => e.scheduled_date))
  const daySessions = entries.filter((e) => e.scheduled_date === selected && !e.is_rest_day)

  return (
    <Screen edges={['top']}>
      <Reveal>
        <ScreenHeader title="Planning" subtitle="Séances de la semaine" />
      </Reveal>

      {/* Sélecteur patient */}
      <Reveal delay={60}>
        {patients.length === 0 ? (
          <Card><EmptyState title="Aucun patient" description="Invitez un patient pour planifier ses séances." /></Card>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 2 }}>
            {patients.map((p) => {
              const active = p.id === activePatientId
              return (
                <Pressable
                  key={p.id}
                  onPress={() => setPatientId(p.id)}
                  style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 999, backgroundColor: active ? T.primary : T.surface, borderWidth: 1, borderColor: active ? T.primary : T.border }}
                >
                  <Text style={{ fontFamily: Fonts.bodyMedium, fontSize: fs(14), color: active ? T.on : T.text }}>{p.full_name}</Text>
                </Pressable>
              )
            })}
          </ScrollView>
        )}
      </Reveal>

      {patients.length > 0 ? (
        <>
          {/* Navigation semaine */}
          <Reveal delay={120}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <IconBtn name="chevronL" label="Semaine précédente" size={40} onPress={() => setWeekOffset((w) => w - 1)} />
              <Text style={{ fontFamily: Fonts.bodySemibold, fontSize: fs(14.5), color: T.text }}>
                {weekStart.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })} – {weekEnd.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
              </Text>
              <IconBtn name="chevronR" label="Semaine suivante" size={40} onPress={() => setWeekOffset((w) => w + 1)} />
            </View>
          </Reveal>

          {/* Bande hebdo */}
          <Reveal delay={160}>
            {scheduleQ.isLoading ? (
              <Card><Skeleton height={64} /></Card>
            ) : (
              <WeekCalendar weekStart={weekStart} sessionDates={sessionDates} selected={selected} onSelect={setSelected} />
            )}
          </Reveal>

          {/* Détail du jour */}
          <Reveal delay={200}>
            <View>
              <SectionLabel>{formatLongFrDate(new Date(selected))}</SectionLabel>
              {daySessions.length === 0 ? (
                <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Icon name="leaf" size={20} color={T.textMuted} />
                  <Text style={{ fontSize: fs(15), color: T.textMuted }}>Jour de repos — aucune séance planifiée.</Text>
                </Card>
              ) : (
                <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Icon name="dumbbell" size={20} color={T.primary} />
                  <Text style={{ fontSize: fs(15.5), fontWeight: '600', color: T.text }}>
                    {daySessions.length} séance{daySessions.length > 1 ? 's' : ''} planifiée{daySessions.length > 1 ? 's' : ''}
                  </Text>
                </Card>
              )}
            </View>
          </Reveal>
        </>
      ) : null}
    </Screen>
  )
}
