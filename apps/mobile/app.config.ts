import 'dotenv/config';
import type { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  name: 'AgriRent',
  slug: 'agrirent-mobile',
  version: '1.0.0',
  scheme: 'agrirent',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  updates: { enabled: false },
  assetBundlePatterns: ['**/*'],
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.agrirent.mobile'
  },
  android: {
    package: 'com.agrirent.mobile',
    adaptiveIcon: {
      foregroundImage: undefined,
      backgroundColor: '#ffffff'
    },
    permissions: ['NOTIFICATIONS', 'ACCESS_FINE_LOCATION', 'ACCESS_COARSE_LOCATION']
  },
  plugins: ['expo-notifications', 'expo-localization'],
  extra: {
    API_BASE_URL: process.env.API_BASE_URL ?? 'http://localhost:5000',
    RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID ?? '',
    eas: { projectId: process.env.EAS_PROJECT_ID ?? '' }
  }
});
