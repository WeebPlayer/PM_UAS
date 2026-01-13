import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, StatusBar, Platform } from 'react-native';
import { supabase } from '@/lib/supabase';
import { SciFiInput } from '@/components/sciFiInput';
import { SciFiButton } from '@/components/sciFiButton';
import { Stack } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

// Komponen Grid Background (Garis-garis tipis)
const TechGrid = () => (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {/* Garis Horizontal */}
        {[...Array(10)].map((_, i) => (
            <View
                key={`h-${i}`}
                style={[styles.gridLine, { top: `${i * 10}%`, height: 1, width: '100%' }]}
            />
        ))}
        {/* Garis Vertikal */}
        {[...Array(6)].map((_, i) => (
            <View
                key={`v-${i}`}
                style={[styles.gridLine, { left: `${i * 20}%`, width: 1, height: '100%' }]}
            />
        ))}
    </View>
);

export default function AuthScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [isLogin, setIsLogin] = useState(true);

    const handleAuth = async () => {
        setLoading(true);
        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
                if (error) throw error;
            } else {
                const { error } = await supabase.auth.signUp({ email, password });
                if (error) throw error;
                Alert.alert('LINK ESTABLISHED', 'Verification signal sent to your email frequency.');
            }
        } catch (error: any) {
            Alert.alert('ACCESS DENIED', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar barStyle="light-content" />

            {/* 1. Background: Deep Space Gradient */}
            <LinearGradient
                colors={['#020b14', '#051829', '#000000']}
                style={StyleSheet.absoluteFill}
            />

            {/* 2. Tech Grid Overlay */}
            <TechGrid />

            <View style={styles.content}>
                {/* Header */}
                <Animated.View entering={FadeInDown.duration(800)} style={styles.header}>
                    <Text style={styles.logoText}>XINLA<Text style={styles.cyanText}>TV</Text></Text>
                    <View style={styles.separator} />
                    <Text style={styles.subLogo}>SECURE TERMINAL // V.2.0</Text>
                </Animated.View>

                {/* Form Container */}
                <Animated.View entering={FadeInUp.duration(800).delay(200)} style={styles.formCard}>
                    {/* Hiasan Sudut Form */}
                    <View style={[styles.corner, { top: 0, left: 0, borderTopWidth: 2, borderLeftWidth: 2 }]} />
                    <View style={[styles.corner, { bottom: 0, right: 0, borderBottomWidth: 2, borderRightWidth: 2 }]} />

                    <SciFiInput
                        label="USER_ID // EMAIL"
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        placeholderTextColor="#445"
                    />
                    <SciFiInput
                        label="PASSCODE"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        placeholderTextColor="#445"
                    />

                    <View style={{ height: 24 }} />

                    <SciFiButton
                        title={isLogin ? "INITIALIZE" : "REGISTER_NEW"}
                        onPress={handleAuth}
                        loading={loading}
                    />

                    <SciFiButton
                        title={isLogin ? ">> CREATE ACCOUNT" : "<< BACK TO LOGIN"}
                        variant="secondary"
                        onPress={() => setIsLogin(!isLogin)}
                    />
                </Animated.View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    content: { flex: 1, justifyContent: 'center', padding: 24, zIndex: 10 },

    // Grid Style
    gridLine: {
        position: 'absolute',
        backgroundColor: '#00f0ff',
        opacity: 0.05, // Sangat tipis agar tidak mengganggu
    },

    // Header Style
    header: { marginBottom: 50, alignItems: 'center' },
    logoText: {
        fontSize: 48,
        fontWeight: '900',
        color: '#fff',
        letterSpacing: 2,
        fontStyle: 'italic',
        // Efek Glow Text
        textShadowColor: 'rgba(0, 240, 255, 0.8)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
    },
    cyanText: { color: '#00f0ff' },
    separator: { width: 100, height: 2, backgroundColor: '#00f0ff', marginVertical: 10, opacity: 0.5 },
    subLogo: {
        color: '#00f0ff',
        fontSize: 10,
        letterSpacing: 4,
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
        opacity: 0.7
    },

    // Form Card Style
    formCard: {
        backgroundColor: 'rgba(0, 10, 20, 0.85)', // Semi transparan gelap
        padding: 24,
        borderWidth: 1,
        borderColor: 'rgba(0, 240, 255, 0.2)',
    },
    corner: {
        position: 'absolute',
        width: 20,
        height: 20,
        borderColor: '#00f0ff',
    }
});