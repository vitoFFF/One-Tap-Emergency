import { UserProfile } from '@/stores/useUserStore';
import { LocationData } from '@/hooks/useLocation';
import { Platform } from 'react-native';
import * as Device from 'expo-device';
import * as Battery from 'expo-battery';

import * as Crypto from 'expo-crypto';

export const constructEmergencyPayload = async (
    type: 'medical' | 'fire' | 'rescue',
    profile: UserProfile,
    location: LocationData | null
) => {
    // Collect device info
    let batteryLevel = -1;
    try {
        batteryLevel = await Battery.getBatteryLevelAsync();
    } catch (e) {
        // Battery info might not be available
    }

    return {
        event_id: Crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        type: type.toUpperCase(),
        location: location ? {
            lat: location.latitude,
            lng: location.longitude,
            accuracy_meters: location.accuracy,
            heading: location.heading,
            speed: location.speed,
        } : null,
        user_profile: {
            full_name: profile.fullName,
            phone: profile.phoneNumber,
            medical_id: {
                blood_type: profile.bloodType,
                allergies: profile.allergies,
                conditions: profile.conditions,
            }
        },
        device_status: {
            battery_level: batteryLevel,
            os: Platform.OS,
            model: Device.modelName,
        }
    };
};
