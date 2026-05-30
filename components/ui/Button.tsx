// Button — pill, variants primary/soft/ghost/quiet, tailles sm/md/lg.
// Port RN de VM.Btn (theme.jsx). Taille texte réactive via useFs().
import type { ReactNode } from 'react'
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native'
import { Fonts, Theme } from '@/lib/constants'
import { useFs } from '@/stores/uiStore'
import { Icon } from './Icon'
import type { IconName } from './icons'

type Variant = 'primary' | 'soft' | 'ghost' | 'quiet'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  onPress?: () => void
  variant?: Variant
  size?: Size
  full?: boolean
  icon?: IconName
  disabled?: boolean
  style?: StyleProp<ViewStyle>
}

const PAD: Record<Size, { v: number; h: number }> = {
  lg: { v: 17, h: 26 },
  md: { v: 14, h: 22 },
  sm: { v: 10, h: 16 },
}
const FONT: Record<Size, number> = { lg: 18, md: 16.5, sm: 15 }

const VARIANTS: Record<Variant, { bg: string; color: string; border?: string; shadow?: boolean }> = {
  primary: { bg: Theme.primary, color: Theme.on, shadow: true },
  soft: { bg: Theme.soft, color: Theme.deep },
  ghost: { bg: 'transparent', color: Theme.text, border: Theme.borderStrong },
  quiet: { bg: Theme.surfaceAlt, color: Theme.text },
}

export function Button({
  children,
  onPress,
  variant = 'primary',
  size = 'lg',
  full = false,
  icon,
  disabled = false,
  style,
}: ButtonProps) {
  const fs = useFs()
  const v = VARIANTS[variant]
  const pad = PAD[size]

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: v.bg,
          paddingVertical: pad.v,
          paddingHorizontal: pad.h,
          alignSelf: full ? 'stretch' : 'flex-start',
          borderWidth: v.border ? 1.5 : 0,
          borderColor: v.border,
        },
        v.shadow && styles.shadow,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.row}>
        {icon && <Icon name={icon} size={fs(20)} color={v.color} />}
        <Text
          style={{
            color: v.color,
            fontFamily: Fonts.bodySemibold,
            fontSize: fs(FONT[size]),
            letterSpacing: 0.1,
          }}
          numberOfLines={1}
        >
          {children}
        </Text>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  shadow: {
    shadowColor: Theme.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  pressed: { opacity: 0.9, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.5 },
})
