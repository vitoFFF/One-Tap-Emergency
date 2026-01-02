import React, { useState } from 'react';
import { StyleSheet, View, Text, Alert, ActivityIndicator, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmergencyButton } from '@/components/EmergencyButton';
import { useLocation } from '@/hooks/useLocation';
import { useUserStore } from '@/stores/useUserStore';
import { constructEmergencyPayload } from '@/utils/emergencyPayload';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { translations } from '@/constants/translations';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const { location, errorMsg, loading: locationLoading, refreshLocation } = useLocation();
  const { profile } = useUserStore();
  const [status, setStatus] = useState<'IDLE' | 'SENDING' | 'SENT'>('IDLE');

  const t = translations[profile.language];

  const handleTrigger = async (type: 'medical' | 'fire' | 'rescue') => {
    setStatus('SENDING');

    // 1. Construct Payload
    const payload = await constructEmergencyPayload(type, profile, location);

    // 2. Simulate API Call (Log to console)
    console.log("EMERGENCY PAYLOAD:", JSON.stringify(payload, null, 2));

    // Simulate network delay
    setTimeout(() => {
      setStatus('SENT');
      Alert.alert(
        t.dispatcher_notified,
        `${t.saved_message}\nLocation: ${location?.latitude.toFixed(4)}, ${location?.longitude.toFixed(4)}\n\n${t.call_112_btn}...`,
        [
          {
            text: t.done_btn,
            onPress: () => setStatus('IDLE')
          },
          {
            text: t.call_112_btn,
            onPress: () => Linking.openURL('tel:112'),
            style: "destructive"
          }
        ]
      );
      // Auto open dialer after a slight delay if they don't cancel? 
      // Better to let them click or have a separate button.
      // For MVP, we'll suggest it.
    }, 1500);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header / Status Bar */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.headerTitle, { color: theme.text }]}>One-Tap Georgia</Text>
          <View style={styles.statusRow}>
            <View style={[styles.dot, { backgroundColor: location ? '#34C759' : '#FF9500' }]} />
            <Text style={{ color: theme.icon, marginLeft: 6 }}>
              {locationLoading ? t.locating : location ? t.gps_locked : t.searching_gps}
            </Text>
          </View>
        </View>
        <IconSymbol name="shield.fill" size={32} color={theme.tint} />
      </View>

      {/* Location Display */}
      {location && (
        <View style={[styles.locationCard, { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
          <Text style={[styles.locationText, { color: theme.text }]}>
            📍 {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
          </Text>
          <Text style={{ color: theme.icon, fontSize: 12 }}>
            {t.accuracy}: ±{Math.round(location.accuracy || 0)}m
          </Text>
        </View>
      )}

      {/* Emergency Buttons */}
      <View style={styles.buttonContainer}>
        {status === 'SENDING' ? (
          <View style={styles.sendingContainer}>
            <ActivityIndicator size="large" color="#FF3B30" />
            <Text style={[styles.sendingText, { color: theme.text }]}>{t.transmitting}</Text>
          </View>
        ) : (
          <>
            <EmergencyButton type="medical" onTrigger={() => handleTrigger('medical')} />
            <EmergencyButton type="fire" onTrigger={() => handleTrigger('fire')} />
            <EmergencyButton type="rescue" onTrigger={() => handleTrigger('rescue')} />
          </>
        )}
      </View>

      {/* Footer / Disclaimer */}
      <View style={styles.footer}>
        <Text style={{ color: theme.icon, textAlign: 'center', fontSize: 12 }}>
          {t.misuse_warning}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  locationCard: {
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  locationText: {
    fontSize: 16,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 10,
  },
  sendingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  sendingText: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
  },
  footer: {
    marginTop: 20,
  }
});
