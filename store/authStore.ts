import { create } from 'zustand';
import { Session } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthState {
    session: Session | null;
    loading: boolean;
    isPremium: boolean;
    setSession: (session: Session | null) => void;
    setLoading: (loading: boolean) => void;
    upgradeToPremium: () => void;
    resetTier: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            session: null,
            loading: true, // Default true
            isPremium: false,

            setSession: (session) => set({ session }),
            setLoading: (loading) => set({ loading }),
            upgradeToPremium: () => set({ isPremium: true }),
            resetTier: () => set({ isPremium: false }),
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => AsyncStorage),
            // --- TAMBAHKAN INI ---
            // Agar 'loading' tidak ikut disimpan ke storage HP
            partialize: (state) => ({
                session: state.session,
                isPremium: state.isPremium
            }),
        }
    )
);