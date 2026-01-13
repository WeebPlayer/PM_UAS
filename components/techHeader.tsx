import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useNavigation } from 'expo-router';
import { DrawerActions } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
    title: string;
    isBack?: boolean; // True jika halaman butuh tombol back, False jika butuh tombol menu
}

export const TechHeader = ({ title, isBack = false }: Props) => {
    const router = useRouter();
    const navigation = useNavigation();
    const insets = useSafeAreaInsets(); // Supaya tidak ketabrak notch/poni HP

    const handleLeftPress = () => {
        if (isBack) {
            router.back();
        } else {
            navigation.dispatch(DrawerActions.toggleDrawer());
        }
    };

    return (
        <View style={[styles.wrapper, { paddingTop: insets.top }]}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            {/* Background Gradient Header */}
            <LinearGradient
                colors={['rgba(5, 11, 20, 1)', 'rgba(5, 11, 20, 0.9)']}
                style={StyleSheet.absoluteFill}
            />

            <View style={styles.container}>
                {/* Tombol Kiri (Menu / Back) */}
                <TouchableOpacity onPress={handleLeftPress} style={styles.iconBtn}>
                    <Ionicons
                        name={isBack ? "chevron-back" : "menu"}
                        size={24}
                        color="#00f0ff"
                    />
                </TouchableOpacity>

                {/* Judul Halaman */}
                <View style={styles.titleWrapper}>
                    <Text style={styles.title}>{title.toUpperCase()}</Text>
                    {/* Dekorasi kecil di bawah teks */}
                    <View style={styles.titleDecoration} />
                </View>

                {/* Placeholder Kanan (Bisa buat icon notif/profil nanti) */}
                <View style={{ width: 40 }} />
            </View>

            {/* Garis Separator Cyan di Bawah */}
            <View style={styles.bottomLine} />
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        zIndex: 100,
        backgroundColor: '#000',
    },
    container: {
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
    },
    iconBtn: {
        padding: 8,
        borderWidth: 1,
        borderColor: 'rgba(0, 240, 255, 0.3)',
        backgroundColor: 'rgba(0, 240, 255, 0.1)',
        borderRadius: 4,
    },
    titleWrapper: {
        alignItems: 'center',
    },
    title: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 2,
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
        textShadowColor: 'rgba(0, 240, 255, 0.5)',
        textShadowRadius: 10,
    },
    titleDecoration: {
        width: 20,
        height: 2,
        backgroundColor: '#00f0ff',
        marginTop: 4,
    },
    bottomLine: {
        height: 1,
        width: '100%',
        backgroundColor: 'rgba(0, 240, 255, 0.3)',
    }
});