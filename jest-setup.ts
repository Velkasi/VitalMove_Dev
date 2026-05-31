/* eslint-disable @typescript-eslint/no-require-imports */
import '@testing-library/react-native/extend-expect'

// AsyncStorage (utilisé par uiStore)
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
)

// Icônes vectorielles → composant léger
jest.mock('@expo/vector-icons', () => {
  const React = require('react')
  const { View } = require('react-native')
  const Icon = (props: Record<string, unknown>) => React.createElement(View, props)
  return { Ionicons: Icon, MaterialCommunityIcons: Icon }
})

// SVG → vues simples
jest.mock('react-native-svg', () => {
  const React = require('react')
  const { View } = require('react-native')
  const Mock = (props: Record<string, unknown>) => React.createElement(View, props)
  return { __esModule: true, default: Mock, Svg: Mock, Circle: Mock, Path: Mock, G: Mock }
})

// Dégradé → vue simple
jest.mock('expo-linear-gradient', () => {
  const React = require('react')
  const { View } = require('react-native')
  return { LinearGradient: (props: Record<string, unknown>) => React.createElement(View, props) }
})

// Notifications & picker (modules natifs)
jest.mock('expo-notifications', () => ({
  setNotificationHandler: jest.fn(),
  setNotificationChannelAsync: jest.fn(),
  getPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
  requestPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
  getExpoPushTokenAsync: jest.fn().mockResolvedValue({ data: 'ExponentPushToken[test]' }),
  addNotificationResponseReceivedListener: jest.fn().mockReturnValue({ remove: jest.fn() }),
  AndroidImportance: { DEFAULT: 3 },
}))
jest.mock('expo-image-picker', () => ({
  launchImageLibraryAsync: jest.fn(),
  MediaTypeOptions: { Videos: 'Videos' },
}))

// Safe area (importé par les atoms vm)
jest.mock('react-native-safe-area-context', () => {
  const React = require('react')
  const { View } = require('react-native')
  const Passthrough = ({ children, ...p }: { children?: unknown } & Record<string, unknown>) =>
    React.createElement(View, p, children as never)
  return {
    SafeAreaProvider: Passthrough,
    SafeAreaView: Passthrough,
    useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
  }
})
