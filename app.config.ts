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
      [
        'expo-image-picker',
        {
          photosPermission:
            'VitalMove a besoin d\'accéder à vos vidéos pour illustrer les exercices de rééducation.',
        },
      ],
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
