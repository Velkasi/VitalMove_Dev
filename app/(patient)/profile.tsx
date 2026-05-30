// P4 — Profil patient : kiné, médicaments, réglages (taille de texte fonctionnelle),
// contact d'urgence. Déconnexion.
import { useState } from 'react'
import { View, Text, Pressable } from 'react-native'
import {
  Screen,
  Card,
  Btn,
  Avatar,
  Icon,
  IconTile,
  Tag,
  SectionLabel,
  Reveal,
  T,
  useFs,
} from '@/components/patient/vm'
import { EmergencySheet } from '@/components/patient/EmergencySheet'
import { Skeleton } from '@/components/ui/Skeleton'
import { Toast } from '@/components/ui/Toast'
import { usePatientId } from '@/hooks/usePatientId'
import { usePatient } from '@/hooks/usePatients'
import { usePractitioner } from '@/hooks/usePractitioner'
import { useMedications, useLogIntake, useRemoveIntake } from '@/hooks/useMedications'
import type { Medication } from '@/types/app.types'
import { useTodaySession } from '@/hooks/useSession'
import { useUIStore } from '@/stores/uiStore'
import { useAuthStore } from '@/stores/authStore'
import { signOut } from '@/services/auth.service'
import { initials, todayISO } from '@/lib/dateUtils'
import type { TextSizePref } from '@/lib/constants'

const SIZE_OPTIONS: { key: TextSizePref; label: string }[] = [
  { key: 'standard', label: 'Standard' },
  { key: 'confort', label: 'Confort' },
  { key: 'grand', label: 'Grande' },
]

function computeAge(birth?: string | null): number | null {
  if (!birth) return null
  const b = new Date(birth)
  const now = new Date()
  let age = now.getFullYear() - b.getFullYear()
  const m = now.getMonth() - b.getMonth()
  if (m < 0 || (m === 0 && now.getDate() < b.getDate())) age--
  return age
}

export default function PatientProfileScreen() {
  const fs = useFs()
  const patientId = usePatientId()
  const [sosOpen, setSosOpen] = useState(false)

  const patientQ = usePatient(patientId)
  const practitionerQ = usePractitioner(patientQ.data?.practitioner_id)
  const medsQ = useMedications(patientId)
  const session = useTodaySession(patientId)
  const logIntake = useLogIntake(patientId)
  const removeIntake = useRemoveIntake(patientId)

  const textSize = useUIStore((s) => s.textSize)
  const setTextSize = useUIStore((s) => s.setTextSize)
  const resetAuth = useAuthStore((s) => s.signOut)

  const patient = patientQ.data
  const age = computeAge(patient?.birth_date)
  const today = todayISO()
  const meds: Medication[] = medsQ.data ?? []

  const toggleIntake = (medId: string, taken: boolean) => {
    if (taken) removeIntake.mutate({ medicationId: medId, intakeDate: today })
    else logIntake.mutate({ medicationId: medId, intakeDate: today })
  }

  const onSignOut = async () => {
    try {
      await signOut()
      resetAuth()
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Déconnexion impossible', text2: e?.message })
    }
  }

  return (
    <Screen>
      {/* Identité */}
      <Reveal>
        <View style={{ alignItems: 'center', gap: 10, paddingVertical: 8 }}>
          <Avatar initials={initials(patient?.full_name)} size={84} />
          {patientQ.isLoading ? (
            <Skeleton height={22} width={160} />
          ) : (
            <Text style={{ fontSize: fs(24), fontWeight: '700', color: T.text }}>{patient?.full_name}</Text>
          )}
          <Text style={{ fontSize: fs(15), color: T.textMuted }}>
            {age != null ? `${age} ans · ` : ''}{session.programTitle}
          </Text>
        </View>
      </Reveal>

      {/* Kinésithérapeute */}
      <Reveal delay={60}>
        <Card>
          <SectionLabel>Votre kinésithérapeute</SectionLabel>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <Avatar initials={initials(practitionerQ.data?.full_name)} size={52} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: fs(17.5), fontWeight: '700', color: T.text }}>
                {practitionerQ.data?.full_name ?? 'Votre praticien'}
              </Text>
              <Text style={{ fontSize: fs(14), color: T.textMuted }}>
                {practitionerQ.data?.specialty ?? 'Kinésithérapeute'}
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
            <Btn
              title="Message"
              variant="soft"
              icon="chat"
              size="md"
              style={{ flex: 1 }}
              onPress={() => Toast.show({ type: 'info', text1: 'Messagerie bientôt disponible' })}
            />
            <Btn
              title="Rendez-vous"
              variant="quiet"
              icon="calendar"
              size="md"
              style={{ flex: 1 }}
              onPress={() => Toast.show({ type: 'info', text1: 'Prise de RDV bientôt disponible' })}
            />
          </View>
        </Card>
      </Reveal>

      {/* Médicaments */}
      <Reveal delay={120}>
        <Card>
          <SectionLabel>Mes médicaments</SectionLabel>
          {medsQ.isLoading ? (
            <Skeleton height={56} />
          ) : meds.length === 0 ? (
            <Text style={{ fontSize: fs(15), color: T.textMuted }}>Aucun médicament enregistré.</Text>
          ) : (
            <View style={{ gap: 12 }}>
              {meds.map((m) => {
                const taken = (m.intakes ?? []).some((i) => i.intake_date === today)
                return (
                  <Pressable
                    key={m.id}
                    onPress={() => toggleIntake(m.id, taken)}
                    accessibilityRole="button"
                    accessibilityLabel={`${m.name}, ${taken ? 'pris' : 'à prendre'}`}
                    style={({ pressed }) => ({
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 12,
                      opacity: pressed ? 0.7 : 1,
                    })}
                  >
                    <IconTile
                      name="pill"
                      size={40}
                      bg={taken ? T.goodSoft : T.faint}
                      color={taken ? T.good : T.textFaint}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: fs(16), fontWeight: '700', color: T.text }}>{m.name}</Text>
                      <Text style={{ fontSize: fs(13.5), color: T.textMuted }}>
                        {[m.dose, m.schedule_time].filter(Boolean).join(' · ')}
                      </Text>
                    </View>
                    <Tag
                      bg={taken ? T.goodSoft : T.faint}
                      color={taken ? T.good : T.deep}
                      icon={taken ? 'check' : undefined}
                    >
                      {taken ? 'Pris' : 'À prendre'}
                    </Tag>
                  </Pressable>
                )
              })}
            </View>
          )}
        </Card>
      </Reveal>

      {/* Réglages */}
      <Reveal delay={180}>
        <Card>
          <SectionLabel>Réglages</SectionLabel>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 }}>
            <IconTile name="bell" size={40} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: fs(16), fontWeight: '600', color: T.text }}>Rappels et notifications</Text>
              <Text style={{ fontSize: fs(13.5), color: T.textMuted }}>Activés</Text>
            </View>
          </View>

          {/* Taille du texte — fonctionnel */}
          <View style={{ paddingVertical: 10, gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <IconTile name="sliders" size={40} />
              <Text style={{ flex: 1, fontSize: fs(16), fontWeight: '600', color: T.text }}>Taille du texte</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {SIZE_OPTIONS.map((opt) => {
                const active = textSize === opt.key
                return (
                  <Pressable
                    key={opt.key}
                    onPress={() => setTextSize(opt.key)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    style={{
                      flex: 1,
                      paddingVertical: 12,
                      borderRadius: 999,
                      alignItems: 'center',
                      backgroundColor: active ? T.primary : T.surfaceAlt,
                    }}
                  >
                    <Text style={{ fontSize: fs(14.5), fontWeight: '600', color: active ? T.on : T.text }}>
                      {opt.label}
                    </Text>
                  </Pressable>
                )
              })}
            </View>
          </View>
        </Card>
      </Reveal>

      {/* Urgence */}
      <Reveal delay={240}>
        <Card onPress={() => setSosOpen(true)} style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <IconTile name="phone" size={44} bg={T.dangerSoft} color={T.danger} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: fs(16.5), fontWeight: '700', color: T.text }}>
              {patient?.emergency_contact_name ?? 'Contact d\'urgence'}
            </Text>
            <Text style={{ fontSize: fs(13.5), color: T.textMuted }}>
              {patient?.emergency_contact_phone
                ? `Contact d'urgence · ${patient.emergency_contact_phone}`
                : 'Appeler les secours'}
            </Text>
          </View>
          <Icon name="chevronR" size={fs(20)} color={T.textFaint} />
        </Card>
      </Reveal>

      <Reveal delay={300}>
        <Btn title="Se déconnecter" variant="ghost" full icon="refresh" onPress={onSignOut} />
      </Reveal>

      <EmergencySheet
        visible={sosOpen}
        onClose={() => setSosOpen(false)}
        contactName={patient?.emergency_contact_name}
        contactPhone={patient?.emergency_contact_phone}
      />
    </Screen>
  )
}
