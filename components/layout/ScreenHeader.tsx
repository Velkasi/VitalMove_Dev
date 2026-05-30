// En-tête d'écran VitalMove : titre éditorial, retour optionnel, action droite optionnelle.
import { View, Text } from 'react-native'
import { IconBtn, T } from '@/components/patient/vm'
import { Fonts } from '@/lib/constants'

interface ScreenHeaderProps {
  title: string
  subtitle?: string
  onBack?: () => void
  right?: React.ReactNode
}

export function ScreenHeader({ title, subtitle, onBack, right }: ScreenHeaderProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      {onBack ? <IconBtn name="chevronL" label="Retour" onPress={onBack} /> : null}
      <View style={{ flex: 1 }}>
        {subtitle ? (
          <Text style={{ fontSize: 13.5, color: T.textMuted, letterSpacing: 0.3 }}>{subtitle}</Text>
        ) : null}
        <Text style={{ fontFamily: Fonts.display, fontSize: 28, color: T.text, letterSpacing: -0.4, marginTop: subtitle ? 2 : 0 }}>
          {title}
        </Text>
      </View>
      {right}
    </View>
  )
}
