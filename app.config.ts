export default {
  expo: {
    name: 'VitalMove',
    slug: 'vitalmove',
    version: '1.0.0',
    scheme: 'vitalmove',
    orientation: 'portrait',
    userInterfaceStyle: 'light',
    plugins: [
      'expo-router',
      'expo-notifications',
      'expo-av',
    ],
    ios: {
      bundleIdentifier: 'com.vitalmove.app',
      supportsTablet: false,
    },
    android: {
      package: 'com.vitalmove.app',
    },
    web: {
      bundler: 'metro',
      output: 'static',
    },
    extra: {
      eas: {
        projectId: 'YOUR_EAS_PROJECT_ID',
      },
    },
  },
}
