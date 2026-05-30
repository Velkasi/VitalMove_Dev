// Tag — pastille / badge pill. Port RN de VM.Tag (theme.jsx).
import type { ReactNode } from 'react'
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native'
import { Fonts, Theme } from '@/lib/constants'
import { useFs } from '@/stores/uiStore'

interface TagProps {
  children: ReactNode
  color?: string
  bg?: string
  icon?: ReactNode
  style?: StyleProp<ViewStyle>
}

export function Tag({ children, color, bg, icon, style }: TagProps) {
  const fs = useFs()
  return (
    <View style={[styles.base, { backgroundColor: bg ?? Theme.faint }, style]}>
      {icon}
      <Text
        style={{
          color: color ?? Theme.deep,
          fontFamily: Fonts.bodySemibold,
          fontSize: fs(13.5),
          letterSpacing: 0.2,
        }}
        numberOfLines={1}
      >
        {children}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
})
