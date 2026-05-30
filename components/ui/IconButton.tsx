// IconButton — bouton rond avec icône. Port RN de VM.IconBtn (theme.jsx).
import {
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native'
import { Theme } from '@/lib/constants'
import { Icon } from './Icon'
import type { IconName } from './icons'

interface IconButtonProps {
  name: IconName
  onPress?: () => void
  size?: number
  bg?: string
  color?: string
  iconSize?: number
  style?: StyleProp<ViewStyle>
}

export function IconButton({
  name,
  onPress,
  size = 46,
  bg,
  color,
  iconSize,
  style,
}: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          width: size,
          height: size,
          backgroundColor: bg ?? Theme.surface,
        },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Icon name={name} size={iconSize ?? size * 0.46} color={color ?? Theme.text} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Theme.border,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#385644',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  pressed: { opacity: 0.9, transform: [{ scale: 0.96 }] },
})
