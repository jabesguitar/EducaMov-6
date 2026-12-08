import type { CapacitorConfig } from '@capacitor/cli';
const config: CapacitorConfig = {
  appId: 'br.com.educamov6.app',
  appName: 'EducaMov 6',
  webDir: 'dist',
  backgroundColor: '#E9E0D0',
  plugins: { SplashScreen: { launchShowDuration: 1200, launchAutoHide: true, launchFadeOutDuration: 250, backgroundColor: '#E9E0D0', androidSplashResourceName: 'splash', androidScaleType: 'CENTER_INSIDE', showSpinner: false, splashFullScreen: true } },
  android: { allowMixedContent: false, captureInput: true }
};
export default config;
