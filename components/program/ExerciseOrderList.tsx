// Liste ordonnée d'exercices d'un programme (monter / descendre / retirer).
import { View, Text, Pressable } from 'react-native'
import { Icon, T } from '@/components/patient/vm'
import { Fonts } from '@/lib/constants'

export interface OrderItem {
  exerciseId: string
  title: string
  bodyPart?: string | null
}

interface ExerciseOrderListProps {
  items: OrderItem[]
  onReorder: (items: OrderItem[]) => void
  onRemove: (exerciseId: string) => void
}

export function ExerciseOrderList({ items, onReorder, onRemove }: ExerciseOrderListProps) {
  function move(index: number, dir: -1 | 1) {
    const target = index + dir
    if (target < 0 || target >= items.length) return
    const next = [...items]
    ;[next[index], next[target]] = [next[target], next[index]]
    onReorder(next)
  }

  return (
    <View style={{ gap: 10 }}>
      {items.map((it, i) => (
        <View
          key={it.exerciseId}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            backgroundColor: T.surface,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: T.border,
            paddingVertical: 12,
            paddingHorizontal: 14,
          }}
        >
          <View style={{ width: 28, height: 28, borderRadius: 999, backgroundColor: T.faint, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontFamily: Fonts.bodySemibold, fontSize: 14, color: T.deep }}>{i + 1}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 15.5, fontWeight: '600', color: T.text }} numberOfLines={1}>{it.title}</Text>
            {it.bodyPart ? <Text style={{ fontSize: 13, color: T.textMuted }}>{it.bodyPart}</Text> : null}
          </View>
          <Pressable onPress={() => move(i, -1)} disabled={i === 0} accessibilityLabel="Monter" hitSlop={8} style={{ opacity: i === 0 ? 0.3 : 1, padding: 4 }}>
            <Icon name="chevronD" size={20} color={T.textMuted} />
          </Pressable>
          <Pressable onPress={() => move(i, 1)} disabled={i === items.length - 1} accessibilityLabel="Descendre" hitSlop={8} style={{ opacity: i === items.length - 1 ? 0.3 : 1, padding: 4, transform: [{ rotate: '180deg' }] }}>
            <Icon name="chevronD" size={20} color={T.textMuted} />
          </Pressable>
          <Pressable onPress={() => onRemove(it.exerciseId)} accessibilityLabel="Retirer" hitSlop={8} style={{ padding: 4 }}>
            <Icon name="x" size={20} color={T.danger} />
          </Pressable>
        </View>
      ))}
    </View>
  )
}
