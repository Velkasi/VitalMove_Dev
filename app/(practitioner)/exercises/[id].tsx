// Détail / édition d'un exercice (+ liste des vidéos) + suppression.
import { useEffect, useState } from 'react'
import { View, Text, Alert } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Screen, Card, Btn, Tag, SectionLabel, Reveal, T, useFs } from '@/components/patient/vm'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Field } from '@/components/ui/Field'
import { Skeleton } from '@/components/ui/Skeleton'
import { Toast } from '@/components/ui/Toast'
import { useExercise, useUpdateExercise, useDeleteExercise } from '@/hooks/useExercises'
import type { Video } from '@/types/app.types'

export default function ExerciseDetailScreen() {
  const fs = useFs()
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const exerciseId = id ?? ''

  const exerciseQ = useExercise(exerciseId)
  const updateExercise = useUpdateExercise()
  const deleteExercise = useDeleteExercise()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [bodyPart, setBodyPart] = useState('')

  useEffect(() => {
    if (exerciseQ.data) {
      setTitle(exerciseQ.data.title)
      setDescription(exerciseQ.data.description ?? '')
      setBodyPart(exerciseQ.data.body_part ?? '')
    }
  }, [exerciseQ.data])

  async function handleSave() {
    try {
      await updateExercise.mutateAsync({
        id: exerciseId,
        updates: { title: title.trim(), description: description.trim() || null, body_part: bodyPart.trim() || null },
      })
      Toast.show({ type: 'success', text1: 'Exercice mis à jour' })
    } catch (err) {
      Toast.show({ type: 'error', text1: 'Échec de la mise à jour', text2: err instanceof Error ? err.message : undefined })
    }
  }

  function handleDelete() {
    Alert.alert('Supprimer l\'exercice', 'Cette action est définitive.', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteExercise.mutateAsync(exerciseId)
            Toast.show({ type: 'success', text1: 'Exercice supprimé' })
            router.back()
          } catch (err) {
            Toast.show({ type: 'error', text1: 'Suppression impossible', text2: err instanceof Error ? err.message : undefined })
          }
        },
      },
    ])
  }

  const videos: Video[] = exerciseQ.data?.videos ?? []

  return (
    <Screen edges={['top']}>
      <Reveal>
        <ScreenHeader title="Exercice" onBack={() => router.back()} />
      </Reveal>

      {exerciseQ.isLoading ? (
        <Card><Skeleton height={120} /></Card>
      ) : (
        <>
          <Reveal delay={60}>
            <Card>
              <Field label="Titre" value={title} onChangeText={setTitle} />
              <Field label="Zone du corps" value={bodyPart} onChangeText={setBodyPart} autoCapitalize="none" />
              <Field label="Consignes" value={description} onChangeText={setDescription} multiline />
              <Btn title={updateExercise.isPending ? 'Enregistrement…' : 'Enregistrer'} icon="check" full disabled={updateExercise.isPending} onPress={handleSave} />
            </Card>
          </Reveal>

          <Reveal delay={120}>
            <View>
              <SectionLabel>Vidéos</SectionLabel>
              {videos.length === 0 ? (
                <Card><Text style={{ fontSize: fs(15), color: T.textMuted }}>Aucune vidéo associée.</Text></Card>
              ) : (
                <View style={{ gap: 12 }}>
                  {videos.map((v) => (
                    <Card key={v.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                      <Tag icon="video">{v.label ?? 'Vidéo'}</Tag>
                      <Text style={{ flex: 1, fontSize: fs(13.5), color: T.textMuted }} numberOfLines={1}>
                        {v.storage_path.split('/').pop()}
                      </Text>
                    </Card>
                  ))}
                </View>
              )}
            </View>
          </Reveal>

          <Reveal delay={180}>
            <Btn title="Supprimer l'exercice" variant="ghost" full icon="x" onPress={handleDelete} />
          </Reveal>
        </>
      )}
    </Screen>
  )
}
