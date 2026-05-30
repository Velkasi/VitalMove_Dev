// Sélecteur de vidéo (galerie) — renvoie le fichier choisi au parent qui gère l'upload.
import { Pressable, View, Text } from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { Icon, MediaPlaceholder, T } from '@/components/patient/vm'
import { Fonts } from '@/lib/constants'

export interface PickedVideo {
  uri: string
  name: string
  mimeType: string
  sizeBytes?: number
}

interface VideoUploaderProps {
  value: PickedVideo | null
  onChange: (v: PickedVideo | null) => void
}

export function VideoUploader({ value, onChange }: VideoUploaderProps) {
  async function pick() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Videos,
      quality: 1,
    })
    if (result.canceled || !result.assets?.length) return
    const a = result.assets[0]
    const name = a.fileName ?? a.uri.split('/').pop() ?? `video-${Date.now()}.mp4`
    onChange({
      uri: a.uri,
      name,
      mimeType: a.mimeType ?? 'video/mp4',
      sizeBytes: a.fileSize,
    })
  }

  if (value) {
    return (
      <View style={{ gap: 10 }}>
        <MediaPlaceholder label="vidéo sélectionnée" height={120}>
          <Icon name="video" size={32} color={T.deep} />
        </MediaPlaceholder>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Text style={{ flex: 1, fontSize: 14, color: T.textMuted }} numberOfLines={1}>
            {value.name}
          </Text>
          <Pressable onPress={() => onChange(null)} accessibilityLabel="Retirer la vidéo">
            <Text style={{ fontFamily: Fonts.bodySemibold, fontSize: 14, color: T.danger }}>Retirer</Text>
          </Pressable>
        </View>
      </View>
    )
  }

  return (
    <Pressable
      onPress={pick}
      accessibilityRole="button"
      style={({ pressed }) => ({
        borderWidth: 1.5,
        borderColor: T.borderStrong,
        borderStyle: 'dashed',
        borderRadius: 18,
        paddingVertical: 22,
        alignItems: 'center',
        gap: 8,
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Icon name="video" size={26} color={T.primary} />
      <Text style={{ fontFamily: Fonts.bodySemibold, fontSize: 15, color: T.deep }}>Ajouter une vidéo</Text>
      <Text style={{ fontSize: 13, color: T.textFaint }}>Démonstration de l'exercice (optionnel)</Text>
    </Pressable>
  )
}
