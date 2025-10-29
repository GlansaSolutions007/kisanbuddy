import * as Speech from 'expo-speech';

export function speakIfEnabled(enabled: boolean, text: string) {
  if (!enabled) return;
  try {
    Speech.speak(text, { language: 'en' });
  } catch {
    // ignore speech errors
  }
}
