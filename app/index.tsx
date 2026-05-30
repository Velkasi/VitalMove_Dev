// Écran de démo Goal 1 — vitrine du design system VitalMove.
// Rend les atoms aux couleurs/polices figées + le sélecteur de taille texte
// (rescale toute l'UI). Sera remplacé par l'app patient lors du Goal 3.
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import {
  Avatar,
  Button,
  Card,
  Icon,
  IconButton,
  MediaPlaceholder,
  Reveal,
  Ring,
  Tag,
} from '@/components/ui'
import { Fonts, Theme, type TextSizePref } from '@/lib/constants'
import { useFs, useUIStore } from '@/stores/uiStore'

const SIZE_OPTIONS: { key: TextSizePref; label: string }[] = [
  { key: 'standard', label: 'Standard' },
  { key: 'confort', label: 'Confort' },
  { key: 'grand', label: 'Grand' },
]

export default function Index() {
  const fs = useFs()
  const textSize = useUIStore((s) => s.textSize)
  const setTextSize = useUIStore((s) => s.setTextSize)

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Reveal>
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.kicker, { fontSize: fs(13) }]}>VITALMOVE</Text>
              <Text style={[styles.title, { fontSize: fs(30) }]}>
                Design system
              </Text>
            </View>
            <Avatar initials="M" size={52} />
          </View>
        </Reveal>

        {/* Sélecteur de taille texte */}
        <Reveal delay={60}>
          <Card>
            <View style={styles.cardHead}>
              <Icon name="sliders" size={fs(20)} color={Theme.deep} />
              <Text style={[styles.cardTitle, { fontSize: fs(17) }]}>
                Taille du texte
              </Text>
            </View>
            <View style={styles.segment}>
              {SIZE_OPTIONS.map((opt) => {
                const active = opt.key === textSize
                return (
                  <Pressable
                    key={opt.key}
                    onPress={() => setTextSize(opt.key)}
                    style={[styles.segItem, active && styles.segItemActive]}
                  >
                    <Text
                      style={{
                        fontFamily: active ? Fonts.bodySemibold : Fonts.body,
                        color: active ? Theme.on : Theme.textMuted,
                        fontSize: fs(15),
                      }}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                )
              })}
            </View>
          </Card>
        </Reveal>

        {/* Hero Ring + stats */}
        <Reveal delay={120}>
          <Card>
            <View style={styles.heroRow}>
              <Ring value={0.68} size={104} stroke={11}>
                <Text style={[styles.ringValue, { fontSize: fs(26) }]}>68%</Text>
                <Text style={[styles.ringLabel, { fontSize: fs(12) }]}>séance</Text>
              </Ring>
              <View style={styles.heroInfo}>
                <Text style={[styles.heroTitle, { fontSize: fs(20) }]}>
                  Séance du jour
                </Text>
                <Text style={[styles.heroSub, { fontSize: fs(15) }]}>
                  3 exercices restants
                </Text>
                <View style={styles.tagRow}>
                  <Tag icon={<Icon name="flame" size={fs(14)} color={Theme.deep} />}>
                    7 jours
                  </Tag>
                  <Tag bg={Theme.goodSoft} color={Theme.deep}>
                    Épaule
                  </Tag>
                </View>
              </View>
            </View>
          </Card>
        </Reveal>

        {/* Média placeholder */}
        <Reveal delay={180}>
          <Card padded={false} style={styles.mediaCard}>
            <MediaPlaceholder label="vidéo démo" height={170} radius={0}>
              <IconButton name="play" size={58} bg={Theme.surface} color={Theme.primary} />
            </MediaPlaceholder>
          </Card>
        </Reveal>

        {/* Boutons — variants */}
        <Reveal delay={240}>
          <Card>
            <Text style={[styles.cardTitle, { fontSize: fs(17), marginBottom: 14 }]}>
              Boutons
            </Text>
            <View style={styles.btnCol}>
              <Button icon="check" full onPress={() => {}}>
                Valider la séance
              </Button>
              <Button variant="soft" icon="bell" full onPress={() => {}}>
                Activer les rappels
              </Button>
              <View style={styles.btnRow}>
                <Button variant="ghost" size="md" onPress={() => {}}>
                  Plus tard
                </Button>
                <Button variant="quiet" size="md" icon="chat" onPress={() => {}}>
                  Aide
                </Button>
              </View>
            </View>
          </Card>
        </Reveal>

        {/* Bandeau d'icônes */}
        <Reveal delay={300}>
          <Card sunk>
            <View style={styles.iconStrip}>
              {(['home', 'dumbbell', 'trend', 'user', 'pill', 'calendar', 'heart', 'shield'] as const).map(
                (n) => (
                  <Icon key={n} name={n} size={fs(24)} color={Theme.deep} />
                ),
              )}
            </View>
          </Card>
        </Reveal>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Theme.bg },
  content: { padding: 20, gap: 16, paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  kicker: {
    fontFamily: Fonts.bodyBold,
    letterSpacing: 1.5,
    color: Theme.primary,
  },
  title: { fontFamily: Fonts.display, color: Theme.text, marginTop: 2 },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  cardTitle: { fontFamily: Fonts.bodySemibold, color: Theme.text },
  segment: {
    flexDirection: 'row',
    backgroundColor: Theme.surfaceAlt,
    borderRadius: 999,
    padding: 4,
    gap: 4,
  },
  segItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 999,
  },
  segItemActive: { backgroundColor: Theme.primary },
  heroRow: { flexDirection: 'row', alignItems: 'center', gap: 18 },
  heroInfo: { flex: 1, gap: 6 },
  heroTitle: { fontFamily: Fonts.display, color: Theme.text },
  heroSub: { fontFamily: Fonts.body, color: Theme.textMuted },
  ringValue: { fontFamily: Fonts.display, color: Theme.text },
  ringLabel: { fontFamily: Fonts.body, color: Theme.textMuted },
  tagRow: { flexDirection: 'row', gap: 8, marginTop: 4, flexWrap: 'wrap' },
  mediaCard: { overflow: 'hidden' },
  btnCol: { gap: 12 },
  btnRow: { flexDirection: 'row', gap: 12 },
  iconStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
})
