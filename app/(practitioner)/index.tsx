// Dashboard praticien — patients actifs, adhérence (vue patient_adherence), alertes douleur.
import { View, Text, Alert, Platform } from 'react-native'
import { useRouter } from 'expo-router'
import { Screen, Card, Btn, Ring, Tag, Icon, IconTile, SectionLabel, Reveal, T, useFs } from '@/components/patient/vm'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { EmptyState } from '@/components/layout/EmptyState'
import { Skeleton } from '@/components/ui/Skeleton'
import { Toast } from '@/components/ui/Toast'
import { Fonts } from '@/lib/constants'
import { useAuthStore } from '@/stores/authStore'
import { useAuth } from '@/hooks/useAuth'
import { usePatients } from '@/hooks/usePatients'
import { usePractitioner } from '@/hooks/usePractitioner'
import { useAllAdherence, usePainAlerts } from '@/hooks/useProgress'
import { greeting, firstName } from '@/lib/dateUtils'
import type { Patient, PatientAdherence } from '@/types/app.types'
import type { PainAlert } from '@/services/progress.service'

export default function PractitionerDashboard() {
  const fs = useFs()
  const router = useRouter()
  const practitionerId = useAuthStore((s) => s.session?.user?.id) ?? ''

  const { signOut } = useAuth()

  async function doLogout() {
    try {
      await signOut()
    } catch (err) {
      Toast.show({ type: 'error', text1: 'Déconnexion impossible', text2: err instanceof Error ? err.message : undefined })
    } finally {
      // Redirection explicite (en plus de la garde du RootLayout).
      router.replace('/(auth)/login')
    }
  }

  function handleLogout() {
    // Alert.alert (avec boutons) n'est pas géré par React Native Web → fallback window.confirm.
    if (Platform.OS === 'web') {
      const ok = typeof window !== 'undefined' ? window.confirm('Voulez-vous vraiment vous déconnecter ?') : true
      if (ok) void doLogout()
      return
    }
    Alert.alert('Se déconnecter', 'Voulez-vous vraiment vous déconnecter ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Se déconnecter', style: 'destructive', onPress: () => void doLogout() },
    ])
  }

  const practitionerQ = usePractitioner(practitionerId)
  const patientsQ = usePatients()
  const adherenceQ = useAllAdherence()
  const alertsQ = usePainAlerts(7)

  const patients: Patient[] = patientsQ.data ?? []

  // Adhérence moyenne par patient (la vue renvoie une ligne par programme).
  const adherenceByPatient = new Map<string, number>()
  for (const a of (adherenceQ.data ?? []) as PatientAdherence[]) {
    const prev = adherenceByPatient.get(a.patient_id)
    const pct = a.adherence_percent ?? 0
    adherenceByPatient.set(a.patient_id, prev == null ? pct : Math.round((prev + pct) / 2))
  }

  // Patients avec alerte douleur récente.
  const alertPatientIds = new Set(((alertsQ.data ?? []) as PainAlert[]).map((a) => a.patient_id))
  const alertPatients = patients.filter((p) => alertPatientIds.has(p.id))

  const name = firstName(practitionerQ.data?.full_name) || ''

  return (
    <Screen edges={['top']}>
      <Reveal>
        <ScreenHeader subtitle="Tableau de bord" title={name ? `${greeting()}, ${name}` : greeting()} />
      </Reveal>

      {/* Stats rapides */}
      <Reveal delay={60}>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Card style={{ flex: 1, padding: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Icon name="user" size={20} color={T.primary} />
              <Text style={{ fontSize: fs(14), color: T.textMuted }}>Patients</Text>
            </View>
            <Text style={{ fontFamily: Fonts.display, fontSize: fs(26), color: T.text, marginTop: 8 }}>
              {patientsQ.isLoading ? '—' : patients.length}
            </Text>
          </Card>
          <Card style={{ flex: 1, padding: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Icon name="heart" size={20} color={alertPatients.length ? T.danger : T.good} />
              <Text style={{ fontSize: fs(14), color: T.textMuted }}>Alertes</Text>
            </View>
            <Text style={{ fontFamily: Fonts.display, fontSize: fs(26), color: T.text, marginTop: 8 }}>
              {alertsQ.isLoading ? '—' : alertPatients.length}
            </Text>
          </Card>
        </View>
      </Reveal>

      {/* Alertes douleur */}
      {alertPatients.length > 0 ? (
        <Reveal delay={120}>
          <View>
            <SectionLabel>Douleur élevée signalée</SectionLabel>
            {alertPatients.map((p) => (
              <Card
                key={p.id}
                onPress={() => router.push(`/(practitioner)/patients/${p.id}`)}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 12 }}
              >
                <IconTile name="heart" bg={T.dangerSoft} color={T.danger} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: fs(16.5), fontWeight: '600', color: T.text }}>{p.full_name}</Text>
                  <Text style={{ fontSize: fs(14), color: T.textMuted, marginTop: 2 }}>
                    {p.pathology ?? 'Suivi en cours'}
                  </Text>
                </View>
                <Icon name="chevronR" size={20} color={T.textFaint} />
              </Card>
            ))}
          </View>
        </Reveal>
      ) : null}

      {/* Patients + adhérence */}
      <Reveal delay={180}>
        <View>
          <SectionLabel>Mes patients</SectionLabel>

          {patientsQ.isLoading ? (
            <Card><Skeleton height={56} /></Card>
          ) : patients.length === 0 ? (
            <Card>
              <EmptyState title="Aucun patient" description="Invitez votre premier patient pour démarrer le suivi." />
              <View style={{ height: 12 }} />
              <Btn title="Inviter un patient" icon="plus" full onPress={() => router.push('/(practitioner)/patients/create')} />
            </Card>
          ) : (
            patients.map((p) => {
              const pct = adherenceByPatient.get(p.id)
              return (
                <Card
                  key={p.id}
                  onPress={() => router.push(`/(practitioner)/patients/${p.id}`)}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 12 }}
                >
                  <Ring value={(pct ?? 0) / 100} size={52} stroke={6} color={(pct ?? 0) >= 60 ? T.good : T.primary}>
                    <Text style={{ fontFamily: Fonts.display, fontSize: fs(13), color: T.text }}>
                      {pct != null ? `${pct}%` : '—'}
                    </Text>
                  </Ring>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: fs(16.5), fontWeight: '600', color: T.text }}>{p.full_name}</Text>
                    <Text style={{ fontSize: fs(14), color: T.textMuted, marginTop: 2 }}>
                      {p.pathology ?? 'Suivi en cours'}
                    </Text>
                  </View>
                  {alertPatientIds.has(p.id) ? <Tag bg={T.dangerSoft} color={T.danger}>douleur</Tag> : null}
                  <Icon name="chevronR" size={20} color={T.textFaint} />
                </Card>
              )
            })
          )}
        </View>
      </Reveal>

      {patients.length > 0 ? (
        <Reveal delay={240}>
          <Btn title="Inviter un patient" icon="plus" variant="soft" full onPress={() => router.push('/(practitioner)/patients/create')} />
        </Reveal>
      ) : null}

      <Reveal delay={280}>
        <Btn title="Se déconnecter" icon="arrowR" variant="ghost" full onPress={handleLogout} />
      </Reveal>
    </Screen>
  )
}
