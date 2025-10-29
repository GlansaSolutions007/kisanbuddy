import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SettingsState {
  language: 'en' | 'te' | 'hi' | 'ta';
  voiceAssistEnabled: boolean;
  isOnboardingDone: boolean;
}

const initialState: SettingsState = {
  language: 'en',
  voiceAssistEnabled: false,
  isOnboardingDone: false
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<SettingsState['language']>) {
      state.language = action.payload;
    },
    setVoiceAssistEnabled(state, action: PayloadAction<boolean>) {
      state.voiceAssistEnabled = action.payload;
    },
    setOnboardingDone(state, action: PayloadAction<boolean>) {
      state.isOnboardingDone = action.payload;
    }
  }
});

export const { setLanguage, setVoiceAssistEnabled, setOnboardingDone } = settingsSlice.actions;
export default settingsSlice.reducer;
