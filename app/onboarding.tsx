// P0 — Onboarding VitalMove. 4 slides en fondu, drapeau "vu" en AsyncStorage.
import { useRef, useState } from 'react'
import { View, Text, Pressable, Animated, useWindowDimensions } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { T, Icon, Btn, useFs, useReducedMotion } from '@/components/patient/vm'
import { useUIStore } from '@/stores/uiStore'

const SLIDES = [
  {
    icon: 'leaf' as const,
    title: 'Bienvenue sur VitalMove',
    body: 'Votre programme de kinésithérapie, en douceur et à votre rythme. On avance ensemble, un mouvement à la fois.',
  },
  {
    icon: 'video' as const,
    title: 'Des exercices guidés',
    body: 'Chaque exercice est accompagné d\'une vidéo et d\'instructions simples, pensées pour être suivies tranquillement chez vous.',
  },
  {
    icon: 'trend' as const,
    title: 'Suivez vos progrès',
    body: 'Visualisez vos séances, votre douleur et vos améliorations semaine après semaine. Chaque petit pas compte.',
  },
  {
    icon: 'heart' as const,
    title: 'Toujours accompagné',
    body: 'Restez en lien avec votre kinésithérapeute et joignez un proche en un geste, à tout moment.',
  },
]

export default function OnboardingScreen() {
  const fs = useFs()
  const router = useRouter()
  const reduce = useReducedMotion()
  const { width } = useWindowDimensions()
  const setOnboardingSeen = useUIStore((s) => s.setOnboardingSeen)
  const [idx, setIdx] = useState(0)
  const fade = useRef(new Animated.Value(1)).current
  const slide = SLIDES[idx]
  const last = idx === SLIDES.length - 1

  const finish = () => {
    setOnboardingSeen(true)
    router.replace('/')
  }

  const goTo = (next: number) => {
    if (next >= SLIDES.length) {
      finish()
      return
    }
    if (reduce) {
      setIdx(next)
      return
    }
    Animated.timing(fade, { toValue: 0, duration: 180, useNativeDriver: true }).start(() => {
      setIdx(next)
      Animated.timing(fade, { toValue: 1, duration: 260, useNativeDriver: true }).start()
    })
  }

  const circle = Math.min(132, width * 0.36)

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: T.bg }}>
      {/* Passer */}
      <View style={{ alignItems: 'flex-end', paddingHorizontal: 20, paddingTop: 8 }}>
        {!last && (
          <Pressable onPress={finish} accessibilityRole="button" hitSlop={10} style={{ padding: 8 }}>
            <Text style={{ fontSize: fs(15.5), fontWeight: '600', color: T.textMuted }}>Passer</Text>
          </Pressable>
        )}
      </View>

      <Animated.View style={{ flex: 1, opacity: fade, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 28 }}>
        <View
          style={{
            width: circle,
            height: circle,
            borderRadius: 999,
            backgroundColor: T.soft,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: T.border,
          }}
        >
          <Icon name={slide.icon} size={circle * 0.42} color={T.deep} />
        </View>
        <Text style={{ fontSize: fs(33), fontWeight: '700', color: T.text, textAlign: 'center', lineHeight: fs(40) }}>
          {slide.title}
        </Text>
        <Text style={{ fontSize: fs(17.5), color: T.textMuted, textAlign: 'center', lineHeight: fs(27) }}>
          {slide.body}
        </Text>
      </Animated.View>

      {/* Dots */}
      <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'center', marginBottom: 24 }}>
        {SLIDES.map((_, i) => (
          <View
            key={i}
            style={{
              width: i === idx ? 26 : 8,
              height: 8,
              borderRadius: 999,
              backgroundColor: i === idx ? T.primary : T.surfaceSunk,
            }}
          />
        ))}
      </View>

      <View style={{ paddingHorizontal: 24, paddingBottom: 16 }}>
        <Btn
          title={last ? 'Commencer' : 'Continuer'}
          full
          icon={last ? 'check' : undefined}
          iconRight={last ? undefined : 'arrowR'}
          onPress={() => goTo(idx + 1)}
        />
      </View>
    </SafeAreaView>
  )
}
