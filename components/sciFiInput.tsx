// components/SciFiInput.tsx
import React from 'react';
import { TextInput, View, Text, StyleSheet, TextInputProps } from 'react-native';

interface Props extends TextInputProps {
    label: string;
}

export const SciFiInput = ({ label, ...props }: Props) => {
    return (
        <View style={styles.container}>
            {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
            <Text style={styles.label}>// {label.toUpperCase()}</Text>
            <View style={styles.inputWrapper}>
                <TextInput
                    style={styles.input}
                    placeholderTextColor="#555"
                    {...props}
                />
                {/* Dekorasi sudut kanan bawah */}
                <View style={styles.corner} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { marginBottom: 16, width: '100%' },
    label: {
        color: '#00f0ff', // Cyan Neon
        fontSize: 10,
        marginBottom: 4,
        fontFamily: 'monospace', // Atau font custom sci-fi kamu
        letterSpacing: 2,
    },
    inputWrapper: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderLeftWidth: 2,
        borderLeftColor: '#00f0ff',
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    input: {
        color: '#fff',
        padding: 12,
        fontSize: 16,
        fontFamily: 'monospace',
    },
    corner: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 10,
        height: 10,
        backgroundColor: '#00f0ff',
        transform: [{ rotate: '45deg' }, { translateX: 5 }, { translateY: 5 }],
    }
});