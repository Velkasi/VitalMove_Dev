// Invitation d'un patient (magic link via edge function invite-patient).
import { useState } from 'react'
import { View, Text } from 'react-native'
import { useRouter } from 'expo-router'
import { Screen, Card, Btn, Icon, Reveal, T } from '@/components/patient/vm'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Field } from '@/components/ui/Field'
import { Toast } from '@/components/ui/Toast'
import { useInvitePatient } from '@/hooks/usePatients'

export default function CreatePatientScreen() {
  const router = useRouter()
  const invite = useInvitePatient()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [pathology, setPathology] = useState('')

  async function handleInvite() {
    if (!fullName.trim() || !email.trim()) {
      Toast.show({ type: 'error', text1: 'Nom et email requis' })
      return
    }
    try {
      await invite.mutateAsync({
        fullName: fullName.trim(),
        email: email.trim(),
        pathology: pathology.trim() || undefined,
      })
      Toast.show({ type: 'success', text1: 'Invitation envoyée', text2: `${email.trim()} recevra un lien d'accès.` })
      router.back()
    } catch (err) {
      Toast.show({ type: 'error', text1: 'Invitation impossible', text2: err instanceof Error ? err.message : undefined })
    }
  }

  return (
    <Screen edges={['top']}>
      <Reveal>
        <ScreenHeader title="Inviter un patient" onBack={() => router.back()} />
      </Reveal>

      <Reveal delay={60}>
        <Card>
          <Field label="Nom complet" value={fullName} onChangeText={setFullName} placeholder="Marguerite Lefèvre" autoCapitalize="words" />
          <Field label="Email" value={email} onChangeText={setEmail} placeholder="patient@exemple.com" keyboardType="email-address" autoCapitalize="none" />
          <Field label="Pathologie (optionnel)" value={pathology} onChangeText={setPathology} placeholder="Gonarthrose du genou droit…" multiline />
          <Btn
            title={invite.isPending ? 'Envoi…' : "Envoyer l'invitation"}
            icon="arrowR"
            full
            disabled={invite.isPending}
            onPress={handleInvite}
          />
        </Card>
      </Reveal>

      <Reveal delay={120}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 4 }}>
          <Icon name="shield" size={18} color={T.textMuted} />
          <Text style={{ flex: 1, fontSize: 13.5, color: T.textMuted, lineHeight: 19 }}>
            Le patient reçoit un lien sécurisé par email pour créer son accès. Aucune inscription publique.
          </Text>
        </View>
      </Reveal>
    </Screen>
  )
}
