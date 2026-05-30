import { Component, type ReactNode } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Colors, Spacing, FontSize } from '@/lib/constants'

interface Props { children: ReactNode }
interface State { hasError: boolean; error?: Error }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Une erreur est survenue</Text>
          <Text style={styles.message}>{this.state.error?.message}</Text>
        </View>
      )
    }
    return this.props.children
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.xl, backgroundColor: Colors.bg.main },
  title: { fontSize: FontSize.lg, fontWeight: '700', color: Colors.status.error, marginBottom: Spacing.sm },
  message: { fontSize: FontSize.sm, color: Colors.text.secondary, textAlign: 'center' },
})
