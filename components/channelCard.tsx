import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
    name: string;
    isLocked: boolean;
    onPress: () => void;
}

export const ChannelCard = ({ name, isLocked, onPress }: Props) => {
    return (
        <TouchableOpacity
            style={styles.wrapper}
            onPress={onPress}
            activeOpacity={0.7}
        >
            {/* Background Utama dengan Border Kiri */}
            <View style={[styles.container, isLocked && styles.lockedContainer]}>

                {/* Dekorasi Garis Atas & Bawah Halus */}
                <View style={styles.decoLineTop} />
                <View style={styles.decoLineBottom} />

                <View style={styles.contentRow}>
                    {/* LED Indicator */}
                    <View style={styles.ledWrapper}>
                        <View style={[styles.led, isLocked ? styles.ledRed : styles.ledCyan]} />
                        <View style={[styles.ledBar, isLocked ? styles.bgRed : styles.bgCyan]} />
                    </View>

                    {/* Nama Channel */}
                    <Text style={[styles.name, isLocked && styles.textLocked]}>
                        {name.toUpperCase()}
                    </Text>
                </View>

                {/* Badge Status Miring */}
                <View style={[styles.badge, isLocked ? styles.badgeLocked : styles.badgeFree]}>
                    <Text style={[styles.badgeText, isLocked ? styles.textRed : styles.textCyan]}>
                        {isLocked ? 'ENCRYPTED' : 'SIGNAL_OK'}
                    </Text>
                </View>

                {/* Ikon Lock jika terkunci */}
                {isLocked && (
                    <View style={styles.lockIcon}>
                        <Ionicons name="lock-closed" size={14} color="#555" />
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: 12,
        // Efek Shadow Glow di luar kartu
        shadowColor: '#00f0ff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    container: {
        backgroundColor: 'rgba(10, 15, 20, 0.9)',
        borderWidth: 1,
        borderColor: 'rgba(0, 240, 255, 0.3)', // Border Cyan tipis
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        overflow: 'hidden',
    },
    lockedContainer: {
        backgroundColor: 'rgba(10, 5, 5, 0.8)',
        borderColor: 'rgba(255, 50, 50, 0.2)', // Border Merah tipis
    },

    // Dekorasi Garis
    decoLineTop: { position: 'absolute', top: 0, right: 0, width: 20, height: 2, backgroundColor: '#00f0ff' },
    decoLineBottom: { position: 'absolute', bottom: 0, left: 0, width: 20, height: 2, backgroundColor: '#00f0ff' },

    contentRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },

    // LED Styles
    ledWrapper: { flexDirection: 'row', alignItems: 'center', marginRight: 16, width: 20 },
    led: { width: 6, height: 6, borderRadius: 3, marginRight: 4 },
    ledCyan: { backgroundColor: '#00f0ff', shadowColor: '#00f0ff', shadowOpacity: 1, shadowRadius: 5 },
    ledRed: { backgroundColor: '#ff3333', shadowColor: '#ff3333', shadowOpacity: 1, shadowRadius: 5 },
    ledBar: { width: 2, height: 12, borderRadius: 1, opacity: 0.5 },
    bgCyan: { backgroundColor: '#00f0ff' },
    bgRed: { backgroundColor: '#ff3333' },

    name: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace', // Font ala Terminal
        letterSpacing: 0.5,
    },
    textLocked: { color: '#666' },

    // Badge Miring (Skew)
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderWidth: 1,
        transform: [{ skewX: '-20deg' }], // Miringkan kotak
        marginLeft: 10,
    },
    badgeFree: { borderColor: '#00f0ff', backgroundColor: 'rgba(0, 240, 255, 0.1)' },
    badgeLocked: { borderColor: '#ff3333', backgroundColor: 'rgba(255, 50, 50, 0.1)' },

    badgeText: {
        fontSize: 10,
        fontWeight: 'bold',
        transform: [{ skewX: '20deg' }], // Balikkan text biar tegak
    },
    textCyan: { color: '#00f0ff' },
    textRed: { color: '#ff3333' },

    lockIcon: { position: 'absolute', right: 4, top: 4, opacity: 0.5 }
});