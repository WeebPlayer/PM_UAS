import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { useAuthStore } from '@/store/authStore';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; // Icon set bawaan Expo

export default function SideBar(props: any) {
    const { session, setSession } = useAuthStore();
    const router = useRouter();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        setSession(null);
        router.replace('/auth');
    };

    return (
        <View style={styles.container}>
            {/* Header Sidebar: User Profile */}
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>ID</Text>
                </View>
                <View>
                    <Text style={styles.username} numberOfLines={1}>
                        {session?.user.email?.split('@')[0].toUpperCase()}
                    </Text>
                    <Text style={styles.status}>STATUS: ONLINE</Text>
                </View>
            </View>

            <View style={styles.divider} />

            {/* Menu Item List (Navigation) */}
            <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
                <DrawerItemList {...props} />
            </DrawerContentScrollView>

            {/* Footer: Logout */}
            <View style={styles.footer}>
                <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
                    <Ionicons name="power-outline" size={20} color="#ff4444" />
                    <Text style={styles.logoutText}>TERMINATE SESSION</Text>
                </TouchableOpacity>
                <Text style={styles.version}>XINLA_OS V.1.0</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#09090b' },
    header: {
        padding: 24,
        paddingTop: 60,
        backgroundColor: '#000',
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 40,
        height: 40,
        backgroundColor: '#222',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
        borderWidth: 1,
        borderColor: '#444',
    },
    avatarText: { color: '#fff', fontWeight: 'bold' },
    username: { color: '#fff', fontWeight: 'bold', fontSize: 16, letterSpacing: 1, width: 160 },
    status: { color: '#00f0ff', fontSize: 10, marginTop: 2, letterSpacing: 2 },

    divider: { height: 1, backgroundColor: '#222', width: '100%' },

    footer: { padding: 20, borderTopWidth: 1, borderTopColor: '#222' },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        backgroundColor: 'rgba(255, 68, 68, 0.1)',
        borderRadius: 4
    },
    logoutText: { color: '#ff4444', marginLeft: 12, fontSize: 12, fontWeight: 'bold', letterSpacing: 1 },
    version: { color: '#333', fontSize: 10, marginTop: 16, textAlign: 'center' }
});