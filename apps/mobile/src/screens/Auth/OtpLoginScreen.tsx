import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useRequestOtpMutation, useVerifyOtpMutation } from '@services/api';
import { useAppDispatch } from '@store';
import { setAuthenticated, setMobile, setRole } from '@store/slices/authSlice';
import { Role } from '@types';

export default function OtpLoginScreen() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const [mobile, setMobileLocal] = useState('');
  const [otp, setOtp] = useState('');
  const [requestOtp, { isLoading: requesting }] = useRequestOtpMutation();
  const [verifyOtp, { isLoading: verifying }] = useVerifyOtpMutation();

  const onRequest = async () => {
    try {
      await requestOtp({ mobile }).unwrap();
      dispatch(setMobile(mobile));
      alert('OTP sent');
    } catch (e) {
      alert('Failed to send OTP');
    }
  };

  const onVerify = async () => {
    try {
      const res = await verifyOtp({ mobile, otp }).unwrap();
      dispatch(setAuthenticated({ token: res.token }));
      const role = (res.role as Role) || 'Farmer';
      dispatch(setRole(role));
    } catch (e) {
      alert('Invalid OTP');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('auth.login') || 'Login'}</Text>
      <TextInput
        placeholder={t('auth.mobile') || 'Mobile Number'}
        keyboardType="phone-pad"
        style={styles.input}
        value={mobile}
        onChangeText={setMobileLocal}
      />
      <Button title={requesting ? 'Sending...' : 'Request OTP'} onPress={onRequest} />
      <TextInput
        placeholder={t('auth.otp') || 'OTP'}
        keyboardType="number-pad"
        style={styles.input}
        value={otp}
        onChangeText={setOtp}
      />
      <Button title={verifying ? 'Verifying...' : 'Verify OTP'} onPress={onVerify} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 16, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginVertical: 8 }
});
