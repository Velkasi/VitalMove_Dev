import { useState } from 'react'
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useRouter } from 'expo-router'
import { registerPractitioner } from '@/services/auth.service'
import { Toast } from '@/components/ui/Toast'
import { Colors, BorderRadius, Spacing, FontSize, Fonts } from '@/lib/constants'

// Complexité minimale (Google Play / bonne pratique) : ≥ 8 caractères, 1 majuscule, 1 chiffre.
function passwordIssue(pw: string): string | null {
  if (pw.length < 8) return 'Le mot de passe doit contenir au moins 8 caractères.'
  if (!/[A-Z]/.test(pw)) return 'Le mot de passe doit contenir au moins une majuscule.'
  if (!/[0-9]/.test(pw)) return 'Le mot de passe doit contenir au moins un chiffre.'
  return null
}

export default function RegisterScreen() {
  const router = useRouter()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleRegister() {
    if (!fullName || !email || !password) {
      Toast.show({ type: 'error', text1: 'Veuillez renseigner nom, email et mot de passe.' })
      return
    }
    const pwIssue = passwordIssue(password)
    if (pwIssue) {
      Toast.show({ type: 'error', text1: 'Mot de passe trop faible', text2: pwIssue })
      return
    }
    setIsLoading(true)
    try {
      await registerPractitioner({ email: email.trim(), password, fullName: fullName.trim() })
      Toast.show({ type: 'success', text1: 'Compte créé', text2: 'Vous pouvez maintenant vous connecter.' })
      router.replace('/(auth)/login')
    } catch (err) {
      Toast.show({ type: 'error', text1: 'Inscription impossible', text2: err instanceof Error ? err.message : undefined })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Créer un compte</Text>
      <Text style={styles.subtitle}>Espace praticien</Text>

      <TextInput
        style={styles.input}
        placeholder="Nom complet"
        value={fullName}
        onChangeText={setFullName}
        autoCapitalize="words"
        placeholderTextColor={Colors.text.disabled}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholderTextColor={Colors.text.disabled}
      />

      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholderTextColor={Colors.text.disabled}
      />
      <Text style={styles.hint}>Au moins 8 caractères, une majuscule et un chiffre.</Text>

      <TouchableOpacity
        style={[styles.button, isLoading && styles.buttonDisabled]}
        onPress={handleRegister}
        disabled={isLoading}
      >
        <Text style={styles.buttonText}>{isLoading ? 'Création...' : 'Créer mon compte'}</Text>
      </TouchableOpacity>

      <View style={styles.loginRow}>
        <Text style={styles.loginText}>Déjà un compte ? </Text>
        <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
          <Text style={styles.loginLink}>Se connecter</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    backgroundColor: Colors.bg.main,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: FontSize['3xl'],
    color: Colors.primary[900],
    textAlign: 'center',
    letterSpacing: -0.4,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSize.lg,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing['2xl'],
  },
  input: {
    backgroundColor: Colors.bg.input,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    fontSize: FontSize.md,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  hint: {
    fontFamily: Fonts.body,
    fontSize: FontSize.sm,
    color: Colors.text.secondary,
    marginTop: -Spacing.sm,
    marginBottom: Spacing.md,
    paddingHorizontal: 2,
  },
  button: {
    backgroundColor: Colors.primary[500],
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
    marginTop: Spacing.sm,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: FontSize.md,
    fontWeight: '600',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  loginText: {
    fontSize: FontSize.md,
    color: Colors.text.secondary,
  },
  loginLink: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.primary[500],
  },
})
