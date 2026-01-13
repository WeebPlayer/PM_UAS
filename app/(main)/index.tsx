import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Alert, ActivityIndicator, Text } from 'react-native';
import { ChannelCard } from '@/components/channelCard';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { loadAndParseM3U, Channel } from '@/utils/m3uParser';
import { useAuthStore } from '@/store/authStore';
import { TechHeader } from '@/components/techHeader'; // <--- Import Header Baru

export default function ChannelListScreen() {
    const router = useRouter();
    const { isPremium } = useAuthStore();
    const [channels, setChannels] = useState<Channel[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAndParseM3U().then((data) => {
            setChannels(data);
            setLoading(false);
        });
    }, []);

    const handlePress = (channel: Channel) => {
        if (!channel.isLocked || isPremium) {
            router.push({ pathname: '/player', params: { url: channel.url, name: channel.name } });
        } else {
            Alert.alert('ENCRYPTED FREQUENCY', 'Level 5 Clearance required.', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'UPGRADE', onPress: () => router.push('/subscribe') }
            ]);
        }
    };

    return (
        <View style={styles.container}>
            {/* Pasang Custom Header */}
            <TechHeader title="XINLA // CHANNELS" />

            <LinearGradient colors={['#050b14', '#000000']} style={StyleSheet.absoluteFill} />

            {loading ? (
                <View style={styles.center}><ActivityIndicator size="large" color="#00f0ff" /><Text style={styles.loadingText}>DECODING SIGNALS...</Text></View>
            ) : (
                <FlatList
                    data={channels}
                    keyExtractor={(item) => item.id}
                    // Tambahkan paddingTop ekstra karena Header kita position: absolute
                    contentContainerStyle={{ padding: 20, paddingTop: 100, paddingBottom: 40 }}
                    renderItem={({ item }) => <ChannelCard name={item.name} isLocked={item.isLocked && !isPremium} onPress={() => handlePress(item)} />}
                />
            )}
        </View>
    );
}
const styles = StyleSheet.create({ container: { flex: 1 }, center: { flex: 1, justifyContent: 'center', alignItems: 'center' }, loadingText: { color: '#00f0ff', marginTop: 10, fontFamily: 'monospace' } });