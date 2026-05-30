// Avatar — initiales sur fond sauge soft. Port RN de VM.Avatar (theme.jsx).
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native'
import { Fonts, Theme } from '@/lib/constants'

interface AvatarProps {
  initials?: string
  size?: number
  style?: StyleProp<ViewStyle>
}

export function Avatar({ initials = 'M', size = 48, style }: AvatarProps) {
  return (
    <View
      style={[
        styles.base,
        { width: size, height: size, borderRadius: 999 },
        style,
      ]}
    >
      <Text
        style={{
          color: Theme.deep,
          fontFamily: Fonts.display,
          fontSize: size * 0.42,
        }}
      >
        {initials}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  base: {
    flexShrink: 0,
    backgroundColor: Theme.soft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Theme.border,
  },
})
