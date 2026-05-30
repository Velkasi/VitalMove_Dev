// Création d'un exercice (+ upload vidéo optionnel dans le bucket privé exercise-videos).
import { useState } from 'react'
import { View, Text, Pressable } from 'react-native'
import { useRouter } from 'expo-router'
import { Screen, Card, Btn, SectionLabel, Reveal, T, useFs } from '@/components/patient/vm'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { Field } from '@/components/ui/Field'
import { VideoUploader, type PickedVideo } from '@/components/video/VideoUploader'
import { Toast } from '@/components/ui/Toast'
import { Fonts } from '@/lib/constants'
import { useAuthStore } from '@/stores/authStore'
import { useCreateExercise } from '@/hooks/useExercises'
import { uploadVideo, createVideoRecord } from '@/services/videos.service'

const DIFFICULTIES = [1, 2, 3, 4, 5]

export default function CreateExerciseScreen() {
  const fs = useFs()
  const router = useRouter()
  const practitionerId = useAuthStore((s) => s.session?.user?.id) ?? ''
  const createExercise = useCreateExercise()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [bodyPart, setBodyPart] = useState('')
  const [difficulty, setDifficulty] = useState(2)
  const [minutes, setMinutes] = useState('4')
  const [video, setVideo] = useState<PickedVideo | null>(null)
  const [busy, setBusy] = useState(false)

  async function handleCreate() {
    if (!title.trim()) {
      Toast.show({ type: 'error', text1: 'Le titre est requis' })
      return
    }
    setBusy(true)
    try {
      const durationSeconds = Math.round((parseFloat(minutes.replace(',', '.')) || 0) * 60) || null
      const exercise = await createExercise.mutateAsync({
        practitioner_id: practitionerId,
        title: title.trim(),
        description: description.trim() || null,
        body_part: bodyPart.trim() || null,
        difficulty,
        duration_seconds: durationSeconds,
        thumbnail_url: null,
        is_public: false,
      })

      if (video) {
        const blob = await (await fetch(video.uri)).blob()
        const storagePath = await uploadVideo({
          practitionerId,
          exerciseId: exercise.id,
          file: blob,
          filename: video.name,
          mimeType: video.mimeType,
        })
        await createVideoRecord({
          exerciseId: exercise.id,
          storagePath,
          mimeType: video.mimeType,
          fileSizeBytes: video.sizeBytes ?? null,
          label: 'Démonstration',
        })
      }

      Toast.show({ type: 'success', text1: 'Exercice créé' })
      router.back()
    } catch (err) {
      Toast.show({ type: 'error', text1: 'Création impossible', text2: err instanceof Error ? err.message : undefined })
    } finally {
      setBusy(false)
    }
  }

  return (
    <Screen edges={['top']}>
      <Reveal>
        <ScreenHeader title="Nouvel exercice" onBack={() => router.back()} />
      </Reveal>

      <Reveal delay={60}>
        <Card>
          <Field label="Titre" value={title} onChangeText={setTitle} placeholder="Flexion du genou assis" autoCapitalize="sentences" />
          <Field label="Zone du corps" value={bodyPart} onChangeText={setBodyPart} placeholder="genou, épaule, dos…" autoCapitalize="none" />
          <Field label="Consignes" value={description} onChangeText={setDescription} placeholder="Décrivez le mouvement, étape par étape…" multiline />
          <Field label="Durée (minutes)" value={minutes} onChangeText={setMinutes} placeholder="4" keyboardType="numeric" />

          <Text style={{ fontFamily: Fonts.bodySemibold, fontSize: 13.5, color: T.textMuted, marginBottom: 8, letterSpacing: 0.2 }}>
            Difficulté
          </Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {DIFFICULTIES.map((d) => {
              const active = d === difficulty
              return (
                <Pressable
                  key={d}
                  onPress={() => setDifficulty(d)}
                  accessibilityRole="button"
                  style={{
                    width: 44, height: 44, borderRadius: 999,
                    alignItems: 'center', justifyContent: 'center',
                    backgroundColor: active ? T.primary : T.surfaceAlt,
                  }}
                >
                  <Text style={{ fontFamily: Fonts.bodySemibold, fontSize: fs(16), color: active ? T.on : T.textMuted }}>{d}</Text>
                </Pressable>
              )
            })}
          </View>
        </Card>
      </Reveal>

      <Reveal delay={120}>
        <View>
          <SectionLabel>Vidéo de démonstration</SectionLabel>
          <VideoUploader value={video} onChange={setVideo} />
        </View>
      </Reveal>

      <Reveal delay={180}>
        <Btn title={busy ? 'Enregistrement…' : "Créer l'exercice"} icon="check" full disabled={busy} onPress={handleCreate} />
      </Reveal>
    </Screen>
  )
}
