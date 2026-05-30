// Création d'un programme : infos + choix et ordre des exercices.
import { useState } from 'react'
import { View, Text, Pressable } from 'react-native'
import { useRouter } from 'expo-router'
import { Screen, Card, Btn, Icon, SectionLabel, Reveal, T, useFs } from '@/components/patient/vm'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Field } from '@/components/ui/Field'
import { ExerciseOrderList, type OrderItem } from '@/components/program/ExerciseOrderList'
import { Skeleton } from '@/components/ui/Skeleton'
import { Toast } from '@/components/ui/Toast'
import { Fonts } from '@/lib/constants'
import { useAuthStore } from '@/stores/authStore'
import { useExercises } from '@/hooks/useExercises'
import { useCreateProgram } from '@/hooks/usePrograms'
import type { Exercise } from '@/types/app.types'

export default function CreateProgramScreen() {
  const fs = useFs()
  const router = useRouter()
  const practitionerId = useAuthStore((s) => s.session?.user?.id) ?? ''
  const exercisesQ = useExercises()
  const createProgram = useCreateProgram()

  const [title, setTitle] = useState('')
  const [objective, setObjective] = useState('')
  const [weeks, setWeeks] = useState('6')
  const [frequency, setFrequency] = useState('3')
  const [selected, setSelected] = useState<OrderItem[]>([])

  const library: Exercise[] = exercisesQ.data ?? []
  const selectedIds = new Set(selected.map((s) => s.exerciseId))
  const available = library.filter((e) => !selectedIds.has(e.id))

  function add(e: Exercise) {
    setSelected((prev) => [...prev, { exerciseId: e.id, title: e.title, bodyPart: e.body_part }])
  }

  async function handleCreate() {
    if (!title.trim()) {
      Toast.show({ type: 'error', text1: 'Le titre est requis' })
      return
    }
    if (selected.length === 0) {
      Toast.show({ type: 'error', text1: 'Ajoutez au moins un exercice' })
      return
    }
    try {
      await createProgram.mutateAsync({
        practitionerId,
        title: title.trim(),
        objective: objective.trim() || null,
        durationWeeks: parseInt(weeks, 10) || null,
        frequencyPerWeek: parseInt(frequency, 10) || null,
        exercises: selected.map((it, i) => ({
          exercise_id: it.exerciseId,
          sort_order: i,
          sets: 3,
          repetitions: 10,
          hold_seconds: 0,
          rest_seconds: 30,
        })),
      })
      Toast.show({ type: 'success', text1: 'Programme créé' })
      router.back()
    } catch (err) {
      Toast.show({ type: 'error', text1: 'Création impossible', text2: err instanceof Error ? err.message : undefined })
    }
  }

  return (
    <Screen edges={['top']}>
      <Reveal>
        <ScreenHeader title="Nouveau programme" onBack={() => router.back()} />
      </Reveal>

      <Reveal delay={60}>
        <Card>
          <Field label="Titre" value={title} onChangeText={setTitle} placeholder="Rééducation du genou" />
          <Field label="Objectif" value={objective} onChangeText={setObjective} placeholder="Retrouver une flexion complète…" multiline />
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Field label="Durée (semaines)" value={weeks} onChangeText={setWeeks} keyboardType="numeric" />
            </View>
            <View style={{ flex: 1 }}>
              <Field label="Séances / sem." value={frequency} onChangeText={setFrequency} keyboardType="numeric" />
            </View>
          </View>
        </Card>
      </Reveal>

      <Reveal delay={120}>
        <View>
          <SectionLabel>Exercices du programme</SectionLabel>
          {selected.length === 0 ? (
            <Card><Text style={{ fontSize: fs(15), color: T.textMuted }}>Aucun exercice. Ajoutez-en ci-dessous.</Text></Card>
          ) : (
            <ExerciseOrderList
              items={selected}
              onReorder={setSelected}
              onRemove={(id) => setSelected((prev) => prev.filter((s) => s.exerciseId !== id))}
            />
          )}
        </View>
      </Reveal>

      <Reveal delay={180}>
        <View>
          <SectionLabel>Ajouter un exercice</SectionLabel>
          {exercisesQ.isLoading ? (
            <Card><Skeleton height={40} /></Card>
          ) : available.length === 0 ? (
            <Card><Text style={{ fontSize: fs(15), color: T.textMuted }}>
              {library.length === 0 ? 'Créez d\'abord des exercices.' : 'Tous les exercices sont déjà ajoutés.'}
            </Text></Card>
          ) : (
            <View style={{ gap: 10 }}>
              {available.map((e) => (
                <Pressable
                  key={e.id}
                  onPress={() => add(e)}
                  accessibilityRole="button"
                  style={({ pressed }) => ({
                    flexDirection: 'row', alignItems: 'center', gap: 12,
                    backgroundColor: T.surface, borderRadius: 16, borderWidth: 1, borderColor: T.border,
                    paddingVertical: 12, paddingHorizontal: 14, opacity: pressed ? 0.7 : 1,
                  })}
                >
                  <Icon name="plus" size={20} color={T.primary} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: fs(15.5), fontWeight: '600', color: T.text }} numberOfLines={1}>{e.title}</Text>
                    {e.body_part ? <Text style={{ fontSize: fs(13), color: T.textMuted }}>{e.body_part}</Text> : null}
                  </View>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      </Reveal>

      <Reveal delay={240}>
        <Btn title={createProgram.isPending ? 'Enregistrement…' : 'Créer le programme'} icon="check" full disabled={createProgram.isPending} onPress={handleCreate} />
      </Reveal>
    </Screen>
  )
}
