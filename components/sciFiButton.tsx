// components/SciFiButton.tsx
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';

interface Props {
    title: string;
    onPress: () => void;
    loading?: boolean;
    variant?: 'primary' | 'secondary';
}

export const SciFiButton = ({ title, onPress, loading, variant = 'primary' }: Props) => {
    return (
        <TouchableOpacity
            style={[styles.btn, variant === 'primary' ? styles.primary : styles.secondary]}
            onPress={onPress}
            disabled={loading}
        >
            {loading ? (
                <ActivityIndicator color="#000" />
            ) : (
                <Text style={[styles.text, variant === 'secondary' && styles.textSecondary]}>
                    [{title.toUpperCase()}]
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    btn: {
        paddingVertical: 14,
        alignItems: 'center',
        marginBottom: 12,
        borderWidth: 1,
    },
    primary: {
        backgroundColor: '#00f0ff', // Cyan
        borderColor: '#00f0ff',
    },
    secondary: {
        backgroundColor: 'transparent',
        borderColor: '#444',
    },
    text: {
        fontWeight: 'bold',
        color: '#000',
        letterSpacing: 1,
        fontSize: 16,
    },
    textSecondary: {
        color: '#888',
    }
});