// EVA slider 0-10 avec @react-native-community/slider
import { View, Text, StyleSheet } from 'react-native'
import Slider from '@react-native-community/slider'
import { Colors } from '@/lib/constants'

interface PainSliderProps {
  value: number
  onChange: (value: number) => void
}

export function PainSlider({ value, onChange }: PainSliderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Douleur : {value}/10</Text>
      <Slider
        minimumValue={0}
        maximumValue={10}
        step={1}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor={Colors.primary[500]}
        maximumTrackTintColor={Colors.bg.input}
        thumbTintColor={Colors.primary[500]}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  label: { color: Colors.text.primary, fontWeight: '600' },
})
