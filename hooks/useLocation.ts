import { useState, useEffect } from 'react';
import * as Location from 'expo-location';

export interface LocationData {
    latitude: number;
    longitude: number;
    accuracy: number | null;
    heading: number | null;
    speed: number | null;
}

export const useLocation = () => {
    const [location, setLocation] = useState<LocationData | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                return;
            }

            // Initial fetch
            refreshLocation();
        })();
    }, []);

    const refreshLocation = async () => {
        setLoading(true);
        try {
            let location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
            setLocation({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                accuracy: location.coords.accuracy,
                heading: location.coords.heading,
                speed: location.coords.speed,
            });
        } catch (e) {
            setErrorMsg('Could not fetch location');
        } finally {
            setLoading(false);
        }
    };

    return { location, errorMsg, loading, refreshLocation };
};
