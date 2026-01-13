import { Slot, useRouter, useSegments, useRootNavigationState } from 'expo-router';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { supabase } from '@/lib/supabase';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

export default function RootLayout() {
    const { session, setSession, loading, setLoading } = useAuthStore();
    const segments = useSegments();
    const router = useRouter();
    const rootNavigationState = useRootNavigationState();

    // State lokal untuk memastikan layout sudah mount sepenuhnya
    const [isReady, setIsReady] = useState(false);

    // 1. Cek Session Supabase
    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setLoading(false);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        return () => subscription.unsubscribe();
    }, []);

    // 2. Set Ready setelah Root Navigation ada key-nya
    useEffect(() => {
        if (rootNavigationState?.key) {
            setIsReady(true);
        }
    }, [rootNavigationState?.key]);

    // 3. Logic Redirect (Dengan Jeda setTimeout)
    useEffect(() => {
        // Jangan lakukan apa-apa kalau belum siap atau masih loading
        if (!isReady || loading) return;

        const inAuthGroup = segments[0] === 'auth';

        // Gunakan setTimeout untuk menghindari error "Attempted to navigate before mounting"
        const timer = setTimeout(() => {
            if (!session && !inAuthGroup) {
                router.replace('/auth');
            } else if (session && inAuthGroup) {
                router.replace('/(main)');
            }
        }, 100); // Jeda 100ms agar aman

        return () => clearTimeout(timer);
    }, [session, loading, segments, isReady]);

    return (
        <View style={{ flex: 1, backgroundColor: '#000' }}>
            <Slot />

            {/* Tampilkan Loading Overlay jika loading data atau sistem belum siap */}
            {(loading || !isReady) && (
                <View style={styles.loadingOverlay}>
                    <ActivityIndicator size="large" color="#00f0ff" />
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#000',
        zIndex: 999,
        justifyContent: 'center',
        alignItems: 'center',
    }
});