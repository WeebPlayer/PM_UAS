import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { TechHeader } from '@/components/techHeader'; // <--- Import Header Baru

export default function SubscribeScreen() {
    const router = useRouter();
    const { upgradeToPremium } = useAuthStore();
    const [showModal, setShowModal] = useState(false);
    const [processing, setProcessing] = useState(false);

    const handlePurchase = () => {
        setProcessing(true);
        setTimeout(() => { setProcessing(false); upgradeToPremium(); setShowModal(true); }, 2000);
    };

    return (
        <View style={styles.container}>
            {/* Header dengan tombol Back (isBack={true}) */}
            <TechHeader title="UPGRADE CLEARANCE" isBack={true} />

            <LinearGradient colors={['#050b14', '#000']} style={StyleSheet.absoluteFill} />

            <View style={styles.content}>
                <View style={styles.card}>
                    <Text style={styles.planName}>ELITE OPERATOR</Text>
                    <Text style={styles.price}>$9.99<Text style={{fontSize:14}}>/mo</Text></Text>
                    <View style={{height:1, backgroundColor:'#00f0ff', marginVertical:20, opacity:0.3}}/>

                    <View style={{marginBottom: 20}}>
                        {["Decrypt All Channels", "4K Uplink Speed", "Remove Ads"].map((feature, i) => (
                            <View key={i} style={{flexDirection:'row', alignItems:'center', marginBottom:8}}>
                                <Ionicons name="checkmark-circle" color="#00f0ff" size={16} />
                                <Text style={{color:'#ccc', marginLeft:8, fontFamily:'monospace'}}>{feature}</Text>
                            </View>
                        ))}
                    </View>

                    <TouchableOpacity style={styles.buyBtn} onPress={handlePurchase} disabled={processing}>
                        {processing ? <ActivityIndicator color="#000"/> : <Text style={styles.buyText}>INITIATE TRANSFER</Text>}
                    </TouchableOpacity>
                </View>
            </View>

            <Modal transparent visible={showModal} animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Ionicons name="shield-checkmark" size={48} color="#00f0ff" />
                        <Text style={styles.modalTitle}>ACCESS GRANTED</Text>
                        <TouchableOpacity style={styles.modalBtn} onPress={() => { setShowModal(false); router.replace('/(main)'); }}>
                            <Text style={styles.modalBtnText}>ENTER SYSTEM</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}
const styles = StyleSheet.create({
    container: { flex: 1 },
    content: { flex: 1, justifyContent: 'center', padding: 24 },
    card: { backgroundColor: 'rgba(20, 30, 40, 0.8)', borderWidth: 1, borderColor: '#00f0ff', padding: 30, marginTop: 40 }, // marginTop supaya gak ketabrak header
    planName: { color: '#00f0ff', fontSize: 14, letterSpacing: 4, fontWeight: 'bold', textAlign:'center' },
    price: { color: '#fff', fontSize: 42, fontWeight: '900', textAlign:'center', marginVertical:10, textShadowColor:'#00f0ff', textShadowRadius:10 },
    buyBtn: { backgroundColor: '#00f0ff', paddingVertical: 16, alignItems: 'center' },
    buyText: { color: '#000', fontWeight: 'bold', letterSpacing: 1 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.9)', justifyContent: 'center', padding: 40 },
    modalContent: { backgroundColor: '#0a0a0a', borderWidth: 1, borderColor: '#333', padding: 30, alignItems: 'center' },
    modalTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginVertical: 20 },
    modalBtn: { borderWidth: 1, borderColor: '#00f0ff', paddingVertical: 12, paddingHorizontal: 30 },
    modalBtnText: { color: '#00f0ff', fontWeight: 'bold' }
});