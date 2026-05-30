// Bibliothèque d'exercices du praticien.
import { View, Text } from 'react-native'
import { useRouter } from 'expo-router'
import { Screen, Card, Btn, Tag, Icon, IconTile, Reveal, T, useFs } from '@/components/patient/vm'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { EmptyState } from '@/components/layout/EmptyState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useExercises } from '@/hooks/useExercises'
import type { Exercise } from '@/types/app.types'

export default function ExercisesScreen() {
  const fs = useFs()
  const router = useRouter()
  const exercisesQ = useExercises()
  const exercises: Exercise[] = exercisesQ.data ?? []

  return (
    <Screen edges={['top']}>
      <Reveal>
        <ScreenHeader
          title="Exercices"
          subtitle="Bibliothèque"
          right={<Btn title="Nouveau" size="sm" icon="plus" onPress={() => router.push('/(practitioner)/exercises/create')} />}
        />
      </Reveal>

      <Reveal delay={60}>
        {exercisesQ.isLoading ? (
          <Card><Skeleton height={56} /></Card>
        ) : exercises.length === 0 ? (
          <Card>
            <EmptyState title="Aucun exercice" description="Créez votre premier exercice de rééducation." />
            <View style={{ height: 12 }} />
            <Btn title="Créer un exercice" icon="plus" full onPress={() => router.push('/(practitioner)/exercises/create')} />
          </Card>
        ) : (
          <View style={{ gap: 12 }}>
            {exercises.map((ex) => {
              const minutes = ex.duration_seconds ? Math.max(1, Math.round(ex.duration_seconds / 60)) : null
              const nbVideos = ex.videos?.length ?? 0
              return (
                <Card
                  key={ex.id}
                  onPress={() => router.push(`/(practitioner)/exercises/${ex.id}`)}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}
                >
                  <IconTile name="dumbbell" />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: fs(16.5), fontWeight: '600', color: T.text }} numberOfLines={1}>
                      {ex.title}
                    </Text>
                    <Text style={{ fontSize: fs(14), color: T.textMuted, marginTop: 2 }}>
                      {[ex.body_part, minutes ? `≈ ${minutes} min` : null].filter(Boolean).join(' · ') || 'Exercice'}
                    </Text>
                  </View>
                  {nbVideos > 0 ? (
                    <Tag icon="video">{nbVideos}</Tag>
                  ) : null}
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
