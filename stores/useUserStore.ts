import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Secure Storage interface for Zustand
const secureStorage = {
  getItem: async (name: string): Promise<string | null> => {
    if (Platform.OS === 'web') {
      return localStorage.getItem(name);
    }
    return await SecureStore.getItemAsync(name);
  },
  setItem: async (name: string, value: string): Promise<void> => {
    if (Platform.OS === 'web') {
      localStorage.setItem(name, value);
      return;
    }
    await SecureStore.setItemAsync(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    if (Platform.OS === 'web') {
      localStorage.removeItem(name);
      return;
    }
    await SecureStore.deleteItemAsync(name);
  },
};

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relation: string;
}

export interface UserProfile {
  fullName: string;
  phoneNumber: string;
  bloodType: string;
  allergies: string[];
  conditions: string[];
  emergencyContacts: EmergencyContact[];
  language: 'ka' | 'en';
}

interface UserState {
  profile: UserProfile;
  setProfile: (profile: Partial<UserProfile>) => void;
  setLanguage: (lang: 'ka' | 'en') => void;
  addContact: (contact: EmergencyContact) => void;
  removeContact: (id: string) => void;
  resetProfile: () => void;
}

const initialProfile: UserProfile = {
  fullName: '',
  phoneNumber: '',
  bloodType: '',
  allergies: [],
  conditions: [],
  emergencyContacts: [],
  language: 'ka',
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      profile: initialProfile,
      setProfile: (updates) =>
        set((state) => ({
          profile: { ...state.profile, ...updates },
        })),
      setLanguage: (lang) =>
        set((state) => ({
          profile: { ...state.profile, language: lang },
        })),
      addContact: (contact) =>
        set((state) => ({
          profile: {
            ...state.profile,
            emergencyContacts: [...state.profile.emergencyContacts, contact],
          },
        })),
      removeContact: (id) =>
        set((state) => ({
          profile: {
            ...state.profile,
            emergencyContacts: state.profile.emergencyContacts.filter((c) => c.id !== id),
          },
        })),
      resetProfile: () => set({ profile: initialProfile }),
    }),
    {
      name: 'user-profile-storage',
      storage: createJSONStorage(() => secureStorage),
    }
  )
);
