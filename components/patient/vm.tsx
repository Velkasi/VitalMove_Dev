// vm.tsx — Kit d'atomes VitalMove portés en React Native.
// Reproduit fidèlement les atoms du prototype (design/vitalmove/project/app/theme.jsx) :
// Icon, Card, Btn, IconBtn, Ring, Tag, Avatar, SectionLabel, IconTile, StatTile,
// Reveal (respect reduce-motion), MediaPlaceholder, Screen.
// L'échelle de texte est pilotée par uiStore.textSize → helper `fs()` via useFs().
import React, { useEffect, useRef, useState } from 'react'
import {
  View,
  Text,
  Pressable,
  ScrollView,
  Animated,
  AccessibilityInfo,
  StyleSheet,
  type ViewStyle,
  type StyleProp,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Svg, { Circle } from 'react-native-svg'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import { Theme, TextScale, Fonts } from '@/lib/constants'
import { useUIStore } from '@/stores/uiStore'

export const T = Theme

// ─────────────────────────────────────────── échelle de texte
export function useFs() {
  const textSize = useUIStore((s) => s.textSize)
  const scale = TextScale[textSize] ?? 1
  return (px: number) => Math.round(px * scale * 10) / 10
}

// ─────────────────────────────────────────── reduce-motion
export function useReducedMotion() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    let mounted = true
    AccessibilityInfo.isReduceMotionEnabled().then((v) => mounted && setReduce(v))
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduce)
    return () => {
      mounted = false
      sub.remove()
    }
  }, [])
  return reduce
}

// ─────────────────────────────────────────── icônes (mapping VM → @expo/vector-icons)
type IconName =
  | 'home' | 'dumbbell' | 'trend' | 'user' | 'play' | 'pause' | 'check'
  | 'chevronR' | 'chevronL' | 'chevronD' | 'bell' | 'pill' | 'phone' | 'heart'
  | 'clock' | 'flame' | 'calendar' | 'plus' | 'x' | 'arrowR' | 'sliders'
  | 'shield' | 'sparkle' | 'chat' | 'video' | 'star' | 'leaf' | 'refresh'

const ICON_MAP: Record<IconName, { lib: 'ion' | 'mci'; name: string }> = {
  home: { lib: 'ion', name: 'home-outline' },
  dumbbell: { lib: 'mci', name: 'dumbbell' },
  trend: { lib: 'ion', name: 'trending-up' },
  user: { lib: 'ion', name: 'person-outline' },
  play: { lib: 'ion', name: 'play' },
  pause: { lib: 'ion', name: 'pause' },
  check: { lib: 'ion', name: 'checkmark' },
  chevronR: { lib: 'ion', name: 'chevron-forward' },
  chevronL: { lib: 'ion', name: 'chevron-back' },
  chevronD: { lib: 'ion', name: 'chevron-down' },
  bell: { lib: 'ion', name: 'notifications-outline' },
  pill: { lib: 'mci', name: 'pill' },
  phone: { lib: 'ion', name: 'call' },
  heart: { lib: 'ion', name: 'heart' },
  clock: { lib: 'ion', name: 'time-outline' },
  flame: { lib: 'ion', name: 'flame' },
  calendar: { lib: 'ion', name: 'calendar-outline' },
  plus: { lib: 'ion', name: 'add' },
  x: { lib: 'ion', name: 'close' },
  arrowR: { lib: 'ion', name: 'arrow-forward' },
  sliders: { lib: 'ion', name: 'options-outline' },
  shield: { lib: 'ion', name: 'shield-outline' },
  sparkle: { lib: 'ion', name: 'sparkles' },
  chat: { lib: 'ion', name: 'chatbubble-outline' },
  video: { lib: 'ion', name: 'videocam-outline' },
  star: { lib: 'ion', name: 'star' },
  leaf: { lib: 'ion', name: 'leaf-outline' },
  refresh: { lib: 'ion', name: 'refresh' },
}

export function Icon({ name, size = 24, color = T.text }: { name: IconName; size?: number; color?: string }) {
  const m = ICON_MAP[name]
  if (!m) return null
  return m.lib === 'mci'
    ? <MaterialCommunityIcons name={m.name as any} size={size} color={color} />
    : <Ionicons name={m.name as any} size={size} color={color} />
}

// ─────────────────────────────────────────── Card
export function Card({
  children,
  style,
  onPress,
  sunk = false,
  padded = true,
}: {
  children: React.ReactNode
  style?: StyleProp<ViewStyle>
  onPress?: () => void
  sunk?: boolean
  padded?: boolean
}) {
  const base: ViewStyle = {
    backgroundColor: sunk ? T.surfaceSunk : T.surface,
    borderRadius: 26,
    padding: padded ? 18 : 0,
    borderWidth: 1,
    borderColor: T.border,
    ...(sunk ? {} : styles.shadowSoft),
  }
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        style={({ pressed }) => [base, pressed && styles.pressed, style]}
      >
        {children}
      </Pressable>
    )
  }
  return <View style={[base, style]}>{children}</View>
}

// ─────────────────────────────────────────── Btn
type Variant = 'primary' | 'soft' | 'ghost' | 'quiet'
export function Btn({
  title,
  onPress,
  variant = 'primary',
  full = false,
  size = 'lg',
  icon,
  iconRight,
  disabled,
  style,
}: {
  title: string
  onPress?: () => void
  variant?: Variant
  full?: boolean
  size?: 'lg' | 'md' | 'sm'
  icon?: IconName
  iconRight?: IconName
  disabled?: boolean
  style?: StyleProp<ViewStyle>
}) {
  const fs = useFs()
  const padV = size === 'lg' ? 17 : size === 'sm' ? 10 : 14
  const padH = size === 'lg' ? 26 : size === 'sm' ? 16 : 22
  const fontSize = fs(size === 'lg' ? 18 : size === 'sm' ? 15 : 16.5)
  const v = {
    primary: { bg: T.primary, color: T.on },
    soft: { bg: T.soft, color: T.deep },
    ghost: { bg: 'transparent', color: T.text },
    quiet: { bg: T.surfaceAlt, color: T.text },
  }[variant]
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.btn,
        {
          backgroundColor: v.bg,
          paddingVertical: padV,
          paddingHorizontal: padH,
          width: full ? '100%' : undefined,
          borderWidth: variant === 'ghost' ? 1.5 : 0,
          borderColor: T.borderStrong,
        },
        variant === 'primary' && styles.shadowPrimary,
        disabled && { opacity: 0.55 },
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      {icon && <Icon name={icon} size={fs(20)} color={v.color} />}
      <Text style={{ color: v.color, fontSize, fontWeight: '600', letterSpacing: 0.1 }}>{title}</Text>
      {iconRight && <Icon name={iconRight} size={fs(20)} color={v.color} />}
    </Pressable>
  )
}

// ─────────────────────────────────────────── IconBtn
export function IconBtn({
  name,
  onPress,
  size = 46,
  bg,
  color,
  iconSize,
  label,
  style,
}: {
  name: IconName
  onPress?: () => void
  size?: number
  bg?: string
  color?: string
  iconSize?: number
  label?: string
  style?: StyleProp<ViewStyle>
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        {
          width: size,
          height: size,
          borderRadius: 999,
          borderWidth: 1,
          borderColor: T.border,
          backgroundColor: bg || T.surface,
          alignItems: 'center',
          justifyContent: 'center',
        },
        styles.shadowSoft,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Icon name={name} size={iconSize || size * 0.46} color={color || T.text} />
    </Pressable>
  )
}

// ─────────────────────────────────────────── Ring (progression circulaire)
export function Ring({
  value = 0,
  size = 92,
  stroke = 9,
  color,
  track,
  children,
}: {
  value?: number
  size?: number
  stroke?: number
  color?: string
  track?: string
  children?: React.ReactNode
}) {
  const v = Math.max(0, Math.min(1, value))
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track || T.surfaceSunk} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color || T.primary}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
        />
      </Svg>
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>{children}</View>
    </View>
  )
}

// ─────────────────────────────────────────── Tag
export function Tag({
  children,
  color,
  bg,
  icon,
  style,
}: {
  children: React.ReactNode
  color?: string
  bg?: string
  icon?: IconName
  style?: StyleProp<ViewStyle>
}) {
  const fs = useFs()
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          paddingVertical: 6,
          paddingHorizontal: 12,
          borderRadius: 999,
          backgroundColor: bg || T.faint,
          alignSelf: 'flex-start',
        },
        style,
      ]}
    >
      {icon && <Icon name={icon} size={fs(14)} color={color || T.deep} />}
      <Text style={{ color: color || T.deep, fontSize: fs(13.5), fontWeight: '600', letterSpacing: 0.2 }}>
        {children}
      </Text>
    </View>
  )
}

// ─────────────────────────────────────────── Avatar
export function Avatar({ initials = 'M', size = 48, style }: { initials?: string; size?: number; style?: StyleProp<ViewStyle> }) {
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: 999,
          backgroundColor: T.soft,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1,
          borderColor: T.border,
        },
        style,
      ]}
    >
      <Text style={{ color: T.deep, fontWeight: '600', fontSize: size * 0.42 }}>{initials}</Text>
    </View>
  )
}

// ─────────────────────────────────────────── SectionLabel
export function SectionLabel({ children }: { children: React.ReactNode }) {
  const fs = useFs()
  return (
    <Text
      style={{
        fontSize: fs(12.5),
        fontWeight: '700',
        letterSpacing: 1,
        textTransform: 'uppercase',
        color: T.textMuted,
        marginBottom: 12,
      }}
    >
      {children}
    </Text>
  )
}

// ─────────────────────────────────────────── IconTile
export function IconTile({ name, bg, color, size = 48 }: { name: IconName; bg?: string; color?: string; size?: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: 15,
        backgroundColor: bg || T.faint,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon name={name} size={size * 0.5} color={color || T.deep} />
    </View>
  )
}

// ─────────────────────────────────────────── StatTile
export function StatTile({ icon, value, label, accent }: { icon: IconName; value: string; label: string; accent?: string }) {
  const fs = useFs()
  return (
    <Card style={{ flex: 1 }}>
      <IconTile name={icon} bg={T.faint} color={accent || T.deep} size={40} />
      <Text style={{ fontFamily: Fonts.display, fontSize: fs(26), color: T.text, marginTop: 12 }}>{value}</Text>
      <Text style={{ fontSize: fs(13.5), color: T.textMuted, marginTop: 2 }}>{label}</Text>
    </Card>
  )
}

// ─────────────────────────────────────────── Reveal (fade + slide, reduce-motion aware)
export function Reveal({
  children,
  delay = 0,
  y = 14,
  style,
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  style?: StyleProp<ViewStyle>
}) {
  const reduce = useReducedMotion()
  const anim = useRef(new Animated.Value(0)).current
  useEffect(() => {
    if (reduce) {
      anim.setValue(1)
      return
    }
    const id = setTimeout(() => {
      Animated.timing(anim, { toValue: 1, duration: 520, useNativeDriver: true }).start()
    }, delay)
    return () => clearTimeout(id)
  }, [reduce])
  return (
    <Animated.View
      style={[
        {
          opacity: anim,
          transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [y, 0] }) }],
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  )
}

// ─────────────────────────────────────────── MediaPlaceholder
export function MediaPlaceholder({
  label = 'vidéo démo',
  height = 200,
  radius = 22,
  children,
  style,
}: {
  label?: string
  height?: number
  radius?: number
  children?: React.ReactNode
  style?: StyleProp<ViewStyle>
}) {
  return (
    <View
      style={[
        {
          height,
          borderRadius: radius,
          overflow: 'hidden',
          backgroundColor: T.surfaceSunk,
          borderWidth: 1,
          borderColor: T.border,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      {children}
      <View
        style={{
          position: 'absolute',
          bottom: 10,
          left: 12,
          backgroundColor: T.surface,
          paddingVertical: 3,
          paddingHorizontal: 8,
          borderRadius: 6,
        }}
      >
        <Text style={{ fontSize: 10, letterSpacing: 0.5, color: T.textFaint, textTransform: 'uppercase' }}>{label}</Text>
      </View>
    </View>
  )
}

// ─────────────────────────────────────────── Screen (fond + safe area + scroll)
export function Screen({
  children,
  scroll = true,
  contentStyle,
  edges = ['top'],
}: {
  children: React.ReactNode
  scroll?: boolean
  contentStyle?: StyleProp<ViewStyle>
  edges?: ('top' | 'bottom' | 'left' | 'right')[]
}) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: T.bg }} edges={edges}>
      {scroll ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[{ padding: 20, paddingBottom: 40, gap: 16 }, contentStyle]}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1, padding: 20 }, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  )
}

// ─────────────────────────────────────────── styles partagés
const styles = StyleSheet.create({
  shadowSoft: {
    shadowColor: T.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 3,
  },
  shadowPrimary: {
    shadowColor: T.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 5,
  },
  pressed: { opacity: 0.85, transform: [{ scale: 0.985 }] },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 999,
  },
})
