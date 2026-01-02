import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    runOnJS,
    cancelAnimation,
    withSpring,
    Easing
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useUserStore } from '@/stores/useUserStore';
import { translations, TranslationKeys } from '@/constants/translations';

interface EmergencyButtonProps {
    type: 'medical' | 'fire' | 'rescue';
    onTrigger: () => void;
}

const CONFIG: Record<'medical' | 'fire' | 'rescue', { color: string; icon: string; translationKey: TranslationKeys }> = {
    medical: { color: '#FF3B30', icon: 'cross.fill', translationKey: 'medical' },
    fire: { color: '#FF9500', icon: 'flame.fill', translationKey: 'fire' },
    rescue: { color: '#007AFF', icon: 'lifebuoy.fill', translationKey: 'rescue' },
};

export const EmergencyButton: React.FC<EmergencyButtonProps> = ({ type, onTrigger }) => {
    const { profile } = useUserStore();
    const t = translations[profile.language];
    const config = CONFIG[type];
    const scale = useSharedValue(1);
    const progress = useSharedValue(0);
    const [isPressing, setIsPressing] = useState(false);

    const handlePressIn = () => {
        setIsPressing(true);
        scale.value = withSpring(0.95);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

        // Start filling the progress
        progress.value = withTiming(1, { duration: 3000, easing: Easing.linear }, (finished) => {
            if (finished) {
                runOnJS(triggerAction)();
            }
        });
    };

    const handlePressOut = () => {
        setIsPressing(false);
        scale.value = withSpring(1);
        cancelAnimation(progress);
        progress.value = withTiming(0, { duration: 200 });
    };

    const triggerAction = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        onTrigger();
        // Reset after trigger
        progress.value = 0;
        setIsPressing(false);
        scale.value = withSpring(1);
    };

    const animatedScaleStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const animatedProgressStyle = useAnimatedStyle(() => ({
        height: `${progress.value * 100}%`,
        opacity: progress.value > 0 ? 0.3 : 0,
    }));

    return (
        <View style={styles.container}>
            <Pressable
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={styles.pressable}
            >
                <Animated.View style={[
                    styles.button,
                    { backgroundColor: config.color, shadowColor: config.color }, // Dynamic shadow color
                    animatedScaleStyle
                ]}>
                    {/* Progress Fill Overlay - fills from bottom */}
                    <View style={styles.overlayContainer}>
                        <Animated.View style={[
                            styles.fillOverlay,
                            { backgroundColor: 'white' },
                            animatedProgressStyle
                        ]} />
                    </View>

                    <View style={styles.content}>
                        <IconSymbol name={config.icon as any} size={48} color="#FFF" />
                        <Text style={styles.label}>{t[config.translationKey]}</Text>
                        {isPressing && (
                            <Text style={styles.hint}>{t.hold_to_call}</Text>
                        )}
                    </View>
                </Animated.View>
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginVertical: 10,
        alignItems: 'center',
    },
    pressable: {
        width: '100%',
        alignItems: 'center',
    },
    button: {
        width: '100%',
        height: 120, // Rectangular wide buttons for ease of access
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        // Shadow for depth
        elevation: 8,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    overlayContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
    },
    fillOverlay: {
        width: '100%',
    },
    content: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    label: {
        color: 'white',
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: 2,
        marginTop: 5,
    },
    hint: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 12,
        fontWeight: 'bold',
        marginTop: 5,
        position: 'absolute',
        bottom: -20, // Push it down a bit
    }
});
