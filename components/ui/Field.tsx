// Champ de formulaire VitalMove : label + TextInput thémé (fond surfaceAlt, rayon doux).
import { View, Text, TextInput, type KeyboardTypeOptions } from 'react-native'
import { T } from '@/components/patient/vm'
import { Fonts } from '@/lib/constants'

interface FieldProps {
  label: string
  value: string
  onChangeText: (v: string) => void
  placeholder?: string
  keyboardType?: KeyboardTypeOptions
  autoCapitalize?: 'none' | 'sentences' | 'words'
  multiline?: boolean
  secureTextEntry?: boolean
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  autoCapitalize = 'sentences',
  multiline = false,
  secureTextEntry = false,
}: FieldProps) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text
        style={{
          fontFamily: Fonts.bodySemibold,
          fontSize: 13.5,
          color: T.textMuted,
          marginBottom: 8,
          letterSpacing: 0.2,
        }}
      >
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={T.textFaint}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        multiline={multiline}
        secureTextEntry={secureTextEntry}
        style={{
          backgroundColor: T.surfaceAlt,
          borderRadius: 16,
          paddingHorizontal: 16,
          paddingVertical: 14,
          fontSize: 16,
          color: T.text,
          minHeight: multiline ? 96 : undefined,
          textAlignVertical: multiline ? 'top' : 'center',
        }}
      />
    </View>
  )
}
