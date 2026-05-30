// Bibliothèque de programmes du praticien.
import { View, Text } from 'react-native'
import { useRouter } from 'expo-router'
import { Screen, Card, Btn, Tag, Icon, IconTile, Reveal, T, useFs } from '@/components/patient/vm'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { EmptyState } from '@/components/layout/EmptyState'
import { Skeleton } from '@/components/ui/Skeleton'
import { usePrograms } from '@/hooks/usePrograms'
import type { ProgramDetail } from '@/types/app.types'

export default function ProgramsScreen() {
  const fs = useFs()
  const router = useRouter()
  const programsQ = usePrograms()
  const programs = (programsQ.data ?? []) as ProgramDetail[]

  return (
    <Screen edges={['top']}>
      <Reveal>
        <ScreenHeader
          title="Programmes"
          subtitle="Bibliothèque"
          right={<Btn title="Nouveau" size="sm" icon="plus" onPress={() => router.push('/(practitioner)/programs/create')} />}
        />
      </Reveal>

      <Reveal delay={60}>
        {programsQ.isLoading ? (
          <Card><Skeleton height={56} /></Card>
        ) : programs.length === 0 ? (
          <Card>
            <EmptyState title="Aucun programme" description="Composez un programme à partir de vos exercices." />
            <View style={{ height: 12 }} />
            <Btn title="Créer un programme" icon="plus" full onPress={() => router.push('/(practitioner)/programs/create')} />
          </Card>
        ) : (
          <View style={{ gap: 12 }}>
            {programs.map((pr) => {
              const nbEx = pr.program_exercises?.length ?? 0
              return (
                <Card
                  key={pr.id}
                  onPress={() => router.push(`/(practitioner)/programs/${pr.id}`)}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}
                >
                  <IconTile name="dumbbell" bg={T.faint} color={T.primary} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: fs(16.5), fontWeight: '600', color: T.text }} numberOfLines={1}>{pr.title}</Text>
                    <Text style={{ fontSize: fs(14), color: T.textMuted, marginTop: 2 }}>
                      {[`${nbEx} exercice${nbEx > 1 ? 's' : ''}`, pr.frequency_per_week ? `${pr.frequency_per_week}×/sem` : null, pr.duration_weeks ? `${pr.duration_weeks} sem` : null].filter(Boolean).join(' · ')}
                    </Text>
                  </View>
                  <Icon name="chevronR" size={20} color={T.textFaint} />
                </Card>
              )
            })}
          </View>
        )}
      </Reveal>
    </Screen>
  )
}
