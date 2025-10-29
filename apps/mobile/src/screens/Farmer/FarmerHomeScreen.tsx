import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useListEquipmentQuery } from '@services/api';
import { useTranslation } from 'react-i18next';

export default function FarmerHomeScreen() {
  const { t } = useTranslation();
  const { data: equipment, isLoading } = useListEquipmentQuery();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('booking.browse_equipment') || 'Browse Equipment'}</Text>
      {isLoading ? (
        <Text>Loading...</Text>
      ) : (
        <>
          {equipment?.slice(0, 5).map((e: any) => (
            <View key={e.id} style={styles.card}>
              <Text style={styles.cardTitle}>{e.name || 'Equipment'}</Text>
              <Text>{e.hourlyRate ? `₹${e.hourlyRate}/hr` : ''}</Text>
              <Button title={t('common.confirm') || 'Confirm'} onPress={() => {}} />
            </View>
          ))}
          {!equipment?.length && <Text>No equipment yet</Text>}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: '600', marginBottom: 16 },
  card: { padding: 12, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, marginBottom: 12 },
  cardTitle: { fontSize: 16, fontWeight: '600' }
});
