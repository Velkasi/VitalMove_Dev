import { useState } from 'react'
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { signInWithEmail } from '@/services/auth.service'
import { Theme, Fonts } from '@/lib/constants'

export default function LoginScreen() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez renseigner votre email et mot de passe.')
      return
    }
    setIsLoading(true)
    try {
      await signInWithEmail(email.trim(), password)
      // La navigation est gérée par le RootLayout via onAuthStateChange
    } catch (err) {
      Alert.alert('Connexion impossible', err instanceof Error ? err.message : 'Une erreur est survenue.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.brand}>VitalMove</Text>
        <Text style={styles.subtitle}>Heureux de vous revoir</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="vous@exemple.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholderTextColor={Theme.textFaint}
          />

          <Text style={[styles.label, { marginTop: 16 }]}>Mot de passe</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor={Theme.textFaint}
          />

          <TouchableOpacity
            style={[styles.button, isLoading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>{isLoading ? 'Connexion…' : 'Se connecter'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.forgotRow}
            onPress={() => router.push('/(auth)/forgot-password')}
          >
            <Text style={styles.linkText}>Mot de passe oublié ?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Pas encore de compte ? </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
            <Text style={styles.signupLink}>Créer un compte</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.bg,
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  brand: {
    fontFamily: Fonts.display,
    fontSize: 38,
    color: Theme.deep,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontFamily: Fonts.body,
    fontSize: 16,
    color: Theme.textMuted,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 28,
  },
  card: {
    backgroundColor: Theme.surface,
    borderRadius: 26,
    padding: 22,
    borderWidth: 1,
    borderColor: Theme.border,
    shadowColor: Theme.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 3,
  },
  label: {
    fontFamily: Fonts.bodySemibold,
    fontSize: 13.5,
    color: Theme.textMuted,
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  input: {
    backgroundColor: Theme.surfaceAlt,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: Theme.text,
  },
  button: {
    backgroundColor: Theme.primary,
    borderRadius: 999,
    paddingVertical: 17,
    marginTop: 22,
    alignItems: 'center',
    shadowColor: Theme.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontFamily: Fonts.bodySemibold,
    color: Theme.on,
    fontSize: 18,
    letterSpacing: 0.1,
  },
  forgotRow: {
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    fontFamily: Fonts.body,
    fontSize: 15,
    color: Theme.textMuted,
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  signupText: {
    fontFamily: Fonts.body,
    fontSize: 15,
    color: Theme.textMuted,
  },
  signupLink: {
    fontFamily: Fonts.bodySemibold,
    fontSize: 15,
    color: Theme.deep,
  },
})
