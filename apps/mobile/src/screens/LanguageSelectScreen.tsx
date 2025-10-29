import React from 'react';
import { View, Text, Button, StyleSheet, Switch } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '@store';
import { setLanguage, setOnboardingDone, setVoiceAssistEnabled } from '@store/slices/settingsSlice';
import { speakIfEnabled } from '@utils/tts';

export default function LanguageSelectScreen() {
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const voiceEnabled = useAppSelector((s) => s.settings.voiceAssistEnabled);

  const onSelect = (lang: 'en' | 'te' | 'hi' | 'ta') => {
    dispatch(setLanguage(lang));
    i18n.changeLanguage(lang);
    speakIfEnabled(voiceEnabled, t('common.language_selected') || 'Language selected');
  };

  const onContinue = () => {
    dispatch(setOnboardingDone(true));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('common.language') || 'Language'}</Text>
      <View style={styles.row}>
        <Button title="English" onPress={() => onSelect('en')} />
        <Button title="తెలుగు" onPress={() => onSelect('te')} />
      </View>
      <View style={styles.row}>
        <Button title="हिंदी" onPress={() => onSelect('hi')} />
        <Button title="தமிழ்" onPress={() => onSelect('ta')} />
      </View>
      <View style={styles.voiceRow}>
        <Text style={styles.voiceLabel}>{t('common.voice_assist') || 'Voice Assistance'}</Text>
        <Switch value={voiceEnabled} onValueChange={(v) => dispatch(setVoiceAssistEnabled(v))} />
      </View>
      <View style={{ height: 16 }} />
      <Button title={t('common.confirm') || 'Confirm'} onPress={onContinue} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 24, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 12 },
  voiceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 },
  voiceLabel: { fontSize: 16 }
});
