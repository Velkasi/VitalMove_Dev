// P2 — Lecteur d'exercice guidé + retour douleur en fin de séance.
// Vidéo via URL signée (Edge Function generate-video-url, TTL 1h) + fallback.
// La validation écrit dans progress_tracking (sets_completed, pain_level,
// completed_at, video_watch_percent) pour chaque exercice de la séance.
import { useEffect, useMemo, useRef, useState } from 'react'
import { View, Text, Pressable, ScrollView, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Video, ResizeMode, type AVPlaybackStatus } from 'expo-av'
import { T, Icon, IconBtn, Btn, Tag, MediaPlaceholder, useFs } from '@/components/patient/vm'
import { Toast } from '@/components/ui/Toast'
import { usePatientId } from '@/hooks/usePatientId'
import { usePatient } from '@/hooks/usePatients'
import { useTodaySession } from '@/hooks/useSession'
import { useVideoUrl } from '@/hooks/useVideoUrl'
import { useLogProgress } from '@/hooks/useProgress'
import { firstName, todayISO } from '@/lib/dateUtils'

const PAIN_FACES = [
  { v: 0, label: 'Aucune', color: T.good },
  { v: 2, label: 'Légère', color: T.good },
  { v: 4, label: 'Modérée', color: '#C9A35C' },
  { v: 6, label: 'Gênante', color: '#C98A5C' },
  { v: 8, label: 'Forte', color: T.danger },
]

function fmtTime(sec: number) {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function ExercisePlayerScreen() {
  const fs = useFs()
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const patientId = usePatientId()
  const patientQ = usePatient(patientId)
  const session = useTodaySession(patientId)
  const logProgress = useLogProgress()

  const list = session.exercises
  const startIndex = Math.max(0, list.findIndex((e) => e.programExerciseId === id))
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    if (list.length) setIdx(startIndex === -1 ? 0 : startIndex)
  }, [list.length])

  const current = list[idx]
  const total = list.length
  const isLast = idx === total - 1

  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)
  const [watchPct, setWatchPct] = useState(0)
  const [finishing, setFinishing] = useState(false)
  const [pain, setPain] = useState<number | null>(null)
  const videoRef = useRef<Video>(null)

  const videoUrlQ = useVideoUrl(current?.videoId ?? '')
  const hasVideo = !!current?.videoId && !!videoUrlQ.data && !videoUrlQ.isError

  // Durée de repli (sans vidéo) : minutes estimées.
  const fallbackDuration = (current?.minutes ?? 4) * 60

  // Reset à chaque changement d'exercice.
  useEffect(() => {
    setPlaying(false)
    setElapsed(0)
    setDuration(0)
    setWatchPct(0)
  }, [idx])

  // Timer de repli quand pas de vidéo.
  useEffect(() => {
    if (hasVideo || !playing) return
    const t = setInterval(() => {
      setElapsed((e) => {
        const next = e + 1
        const pct = Math.min(100, Math.round((next / fallbackDuration) * 100))
        setWatchPct((w) => Math.max(w, pct))
        if (next >= fallbackDuration) {
          setPlaying(false)
          return fallbackDuration
        }
        return next
      })
    }, 1000)
    return () => clearInterval(t)
  }, [hasVideo, playing, fallbackDuration])

  const onStatus = (st: AVPlaybackStatus) => {
    if (!st.isLoaded) return
    const pos = (st.positionMillis ?? 0) / 1000
    const dur = (st.durationMillis ?? 0) / 1000
    setElapsed(pos)
    if (dur) {
      setDuration(dur)
      setWatchPct((w) => Math.max(w, Math.min(100, Math.round((pos / dur) * 100))))
    }
    setPlaying(st.isPlaying)
    if (st.didJustFinish) setPlaying(false)
  }

  const togglePlay = async () => {
    if (hasVideo && videoRef.current) {
      if (playing) await videoRef.current.pauseAsync()
      else await videoRef.current.playAsync()
    } else {
      setPlaying((p) => !p)
    }
  }

  const goPrev = () => idx > 0 && setIdx(idx - 1)
  const goNext = () => {
    if (isLast) setFinishing(true)
    else setIdx(idx + 1)
  }

  const dispDuration = duration || fallbackDuration

  const save = async () => {
    if (pain == null || !session.patientProgramId) return
    try {
      const pending = list.filter((e) => !e.done)
      const targets = pending.length ? pending : list
      for (const ex of targets) {
        await logProgress.mutateAsync({
          patientId,
          patientProgramId: session.patientProgramId,
          programExerciseId: ex.programExerciseId,
          scheduledDate: todayISO(),
          setsCompleted: ex.sets,
          painLevel: pain,
          videoWatchPercent: ex.programExerciseId === current?.programExerciseId ? watchPct : 100,
        })
      }
      Toast.show({ type: 'success', text1: 'Séance enregistrée', text2: 'Bravo, continuez comme ça !' })
      router.replace('/(patient)')
    } catch (e: any) {
      Toast.show({ type: 'error', text1: 'Échec de l\'enregistrement', text2: e?.message ?? 'Réessayez' })
    }
  }

  // ─────────────────────────── Retour douleur
  if (finishing) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: T.bg }}>
        <ScrollView contentContainerStyle={{ padding: 24, gap: 20, flexGrow: 1, justifyContent: 'center' }}>
          <View style={{ alignItems: 'center', gap: 12 }}>
            <View
              style={{
                width: 72,
                height: 72,
                borderRadius: 999,
                backgroundColor: T.goodSoft,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="check" size={36} color={T.good} />
            </View>
            <Text style={{ fontSize: fs(26), fontWeight: '700', color: T.text, textAlign: 'center' }}>
              Séance terminée !
            </Text>
            <Text style={{ fontSize: fs(16), color: T.textMuted, textAlign: 'center', lineHeight: fs(24) }}>
              Bravo {firstName(patientQ.data?.full_name)}. Comment évaluez-vous votre douleur pendant les exercices ?
            </Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
            {PAIN_FACES.map((f) => {
              const active = pain === f.v
              return (
                <Pressable
                  key={f.v}
                  onPress={() => setPain(f.v)}
                  accessibilityRole="button"
                  accessibilityLabel={`Douleur ${f.label}`}
                  style={{ alignItems: 'center', gap: 8, flex: 1 }}
                >
                  <View
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 999,
                      backgroundColor: active ? f.color : T.surface,
                      borderWidth: active ? 0 : 1,
                      borderColor: T.border,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ fontSize: fs(20), fontWeight: '700', color: active ? '#FFFFFF' : f.color }}>
                      {f.v}
                    </Text>
                  </View>
                  <Text style={{ fontSize: fs(12.5), color: active ? T.text : T.textMuted, fontWeight: active ? '700' : '400' }}>
                    {f.label}
                  </Text>
                </Pressable>
              )
            })}
          </View>

          <Btn
            title="Enregistrer"
            full
            icon="check"
            disabled={pain == null || logProgress.isPending}
            onPress={save}
            style={{ marginTop: 12 }}
          />
        </ScrollView>
      </SafeAreaView>
    )
  }

  // ─────────────────────────── Chargement
  if (session.isLoading || !current) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: T.bg, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={T.primary} />
      </SafeAreaView>
    )
  }

  // ─────────────────────────── Lecteur
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: T.bg }}>
      {/* Barre du haut */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 12 }}>
        <IconBtn name="x" label="Fermer" onPress={() => router.back()} />
        <Text style={{ fontSize: fs(16), fontWeight: '600', color: T.text }}>
          Exercice {idx + 1}/{total}
        </Text>
      </View>

      {/* Segments de progression */}
      <View style={{ flexDirection: 'row', gap: 6, paddingHorizontal: 20, marginBottom: 14 }}>
        {list.map((_, k) => {
          const ratio = k < idx ? 1 : k === idx ? Math.min(1, dispDuration ? elapsed / dispDuration : 0) : 0
          return (
            <View key={k} style={{ flex: 1, height: 5, borderRadius: 999, backgroundColor: T.surfaceSunk, overflow: 'hidden' }}>
              <View style={{ width: `${ratio * 100}%`, height: 5, borderRadius: 999, backgroundColor: T.primary }} />
            </View>
          )
        })}
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24, gap: 16 }}>
        {/* Média */}
        {hasVideo ? (
          <Video
            ref={videoRef}
            source={{ uri: videoUrlQ.data as string }}
            style={{ height: 210, borderRadius: 22, backgroundColor: '#000' }}
            resizeMode={ResizeMode.COVER}
            useNativeControls={false}
            onPlaybackStatusUpdate={onStatus}
          />
        ) : (
          <MediaPlaceholder
            height={210}
            label={videoUrlQ.isError ? 'vidéo indisponible' : current.videoId ? 'chargement…' : 'aucune vidéo'}
          >
            <Pressable
              onPress={togglePlay}
              style={{
                width: 64,
                height: 64,
                borderRadius: 999,
                backgroundColor: T.surface,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name={playing ? 'pause' : 'play'} size={30} color={T.primary} />
            </Pressable>
          </MediaPlaceholder>
        )}

        {/* Titre + tags */}
        <View>
          <Text style={{ fontSize: fs(24), fontWeight: '700', color: T.text }}>{current.name}</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
            <Tag icon="dumbbell">
              {current.reps > 0
                ? `${current.sets} séries × ${current.reps}`
                : current.hold > 0
                ? `${current.sets} × ${current.hold}s`
                : `${current.sets} séries`}
            </Tag>
            <Tag icon="clock">
              {fmtTime(elapsed)} / {fmtTime(dispDuration)}
            </Tag>
          </View>
        </View>

        {/* Étapes numérotées */}
        {current.steps.length > 0 && (
          <View style={{ gap: 12, marginTop: 4 }}>
            {current.steps.map((step, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 999,
                    backgroundColor: T.faint,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ fontSize: fs(14), fontWeight: '700', color: T.deep }}>{i + 1}</Text>
                </View>
                <Text style={{ flex: 1, fontSize: fs(16), color: T.text, lineHeight: fs(24) }}>{step}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Contrôles */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 14 }}>
        <IconBtn name="chevronL" label="Précédent" onPress={goPrev} size={54} style={idx === 0 ? { opacity: 0.4 } : undefined} />
        <Btn
          title={playing ? 'Pause' : 'Lecture'}
          variant={playing ? 'soft' : 'primary'}
          icon={playing ? 'pause' : 'play'}
          onPress={togglePlay}
          style={{ flex: 1 }}
        />
        {isLast ? (
          <IconBtn name="check" label="Terminer la séance" onPress={goNext} size={54} bg={T.good} color="#FFFFFF" />
        ) : (
          <IconBtn name="chevronR" label="Exercice suivant" onPress={goNext} size={54} />
        )}
      </View>
    </SafeAreaView>
  )
}
