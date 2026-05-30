// EmergencySheet — feuille modale "Demander de l'aide" (proche + SAMU 15).
// Reproduit VM.Emergency : scrim, poignée, contact d'urgence, bouton SAMU, Annuler.
import { Modal, View, Text, Pressable, Linking } from 'react-native'
import { T, Icon, useFs } from './vm'

export function EmergencySheet({
  visible,
  onClose,
  contactName,
  contactPhone,
  samu = '15',
}: {
  visible: boolean
  onClose: () => void
  contactName?: string | null
  contactPhone?: string | null
  samu?: string
}) {
  const fs = useFs()
  const call = (num?: string | null) => {
    if (!num) return
    Linking.openURL(`tel:${num.replace(/\s+/g, '')}`)
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable
        onPress={onClose}
        style={{ flex: 1, backgroundColor: T.scrim, justifyContent: 'flex-end' }}
      >
        <Pressable
          onPress={(e) => e.stopPropagation()}
          style={{
            backgroundColor: T.surface,
            borderTopLeftRadius: 30,
            borderTopRightRadius: 30,
            padding: 24,
            paddingBottom: 38,
            gap: 16,
          }}
        >
          <View
            style={{
              width: 44,
              height: 5,
              borderRadius: 999,
              backgroundColor: T.surfaceSunk,
              alignSelf: 'center',
              marginBottom: 4,
            }}
          />
          <Text style={{ fontSize: fs(24), fontWeight: '700', color: T.text, textAlign: 'center' }}>
            Demander de l'aide
          </Text>
          <Text style={{ fontSize: fs(15.5), color: T.textMuted, textAlign: 'center', lineHeight: fs(22) }}>
            Joignez un proche ou les secours en un geste.
          </Text>

          {/* Contact d'urgence */}
          {contactPhone ? (
            <Pressable
              onPress={() => call(contactPhone)}
              accessibilityRole="button"
              accessibilityLabel={`Appeler ${contactName ?? 'le contact'}`}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
                backgroundColor: T.soft,
                borderRadius: 20,
                padding: 16,
                opacity: pressed ? 0.85 : 1,
              })}
            >
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 999,
                  backgroundColor: T.surface,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name="user" size={24} color={T.deep} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: fs(17), fontWeight: '700', color: T.text }}>
                  {contactName ?? 'Contact d\'urgence'}
                </Text>
                <Text style={{ fontSize: fs(14), color: T.deep }}>Appeler ce proche</Text>
              </View>
              <Icon name="phone" size={22} color={T.deep} />
            </Pressable>
          ) : null}

          {/* SAMU */}
          <Pressable
            onPress={() => call(samu)}
            accessibilityRole="button"
            accessibilityLabel="Appeler le SAMU"
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              backgroundColor: T.danger,
              borderRadius: 999,
              paddingVertical: 17,
              opacity: pressed ? 0.9 : 1,
            })}
          >
            <Icon name="phone" size={fs(20)} color="#FFFFFF" />
            <Text style={{ color: '#FFFFFF', fontSize: fs(18), fontWeight: '700' }}>
              Appeler le SAMU · {samu}
            </Text>
          </Pressable>

          <Pressable onPress={onClose} accessibilityRole="button" style={{ paddingVertical: 12 }}>
            <Text style={{ textAlign: 'center', fontSize: fs(16), fontWeight: '600', color: T.textMuted }}>
              Annuler
            </Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  )
}
