import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, type TouchableOpacityProps } from 'react-native'
import { Colors, BorderRadius, Spacing, FontSize } from '@/lib/constants'

interface ButtonProps extends TouchableOpacityProps {
  title: string
  variant?: 'primary' | 'secondary' | 'danger'
  isLoading?: boolean
}

export function Button({ title, variant = 'primary', isLoading, disabled, style, ...props }: ButtonProps) {
  const bg = variant === 'primary' ? Colors.primary[500]
    : variant === 'danger' ? Colors.status.error
    : Colors.bg.input

  const textColor = variant === 'secondary' ? Colors.text.primary : '#FFFFFF'

  return (
    <TouchableOpacity
      style={[styles.base, { backgroundColor: bg }, (disabled || isLoading) && styles.disabled, style]}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading
        ? <ActivityIndicator color={textColor} size="small" />
        : <Text style={[styles.text, { color: textColor }]}>{title}</Text>
      }
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.6 },
  text: { fontSize: FontSize.md, fontWeight: '600' },
})
