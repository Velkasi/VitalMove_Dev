import { Text, StyleSheet, type TextProps } from 'react-native'
import { Colors, FontSize } from '@/lib/constants'

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'label'
  color?: string
}

export function Typography({ variant = 'body', color, style, children, ...props }: TypographyProps) {
  return (
    <Text style={[styles[variant], color ? { color } : undefined, style]} {...props}>
      {children}
    </Text>
  )
}

const styles = StyleSheet.create({
  h1: { fontSize: FontSize['3xl'], fontWeight: '700', color: Colors.text.primary },
  h2: { fontSize: FontSize['2xl'], fontWeight: '700', color: Colors.text.primary },
  h3: { fontSize: FontSize.xl, fontWeight: '600', color: Colors.text.primary },
  body: { fontSize: FontSize.md, color: Colors.text.primary },
  caption: { fontSize: FontSize.sm, color: Colors.text.secondary },
  label: { fontSize: FontSize.sm, fontWeight: '600', color: Colors.text.primary },
})
