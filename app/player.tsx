import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, StatusBar, Platform, TouchableWithoutFeedback } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ScreenOrientation from 'expo-screen-orientation';
import { useKeepAwake } from 'expo-keep-awake';
import { LinearGradient } from 'expo-linear-gradient';

const getProtocolInfo = (url: string) => {
    if (url.includes('.m3u8')) return { type: 'HLS', transport: 'TCP/HTTP' };
    if (url.includes('.mp4')) return { type: 'MP4', transport: 'UDP/QUIC' };
    if (url.includes('.mkv')) return { type: 'MKV', transport: 'TCP' };
    return { type: 'STREAM', transport: 'SECURE' };
};

export default function PlayerScreen() {
    const { url, name } = useLocalSearchParams();
    const router = useRouter();

    // State Player UI
    const [isPlaying, setIsPlaying] = useState(true);
    const [isLoading, setIsLoading] = useState(true);
    const [currentTime, setCurrentTime] = useState(0);

    // State untuk HUD (Hide/Show)
    const [showHud, setShowHud] = useState(true);
    const hudTimeout = useRef<NodeJS.Timeout | null>(null);

    const videoSource = typeof url === 'string' ? url : '';
    const protoInfo = getProtocolInfo(videoSource);

    useKeepAwake();

    // 1. Setup Player
    const player = useVideoPlayer(videoSource, (player) => {
        player.loop = true;
        player.play();
        // PENTING: Set interval update waktu (dalam detik, 0.25 = 250ms)
        // Ini memperbaiki masalah timestamp stuck di 0
        player.timeUpdateEventInterval = 0.25;
    });

    // 2. Logic Auto-Hide HUD
    const resetHudTimer = () => {
        setShowHud(true);
        if (hudTimeout.current) clearTimeout(hudTimeout.current);
        // @ts-ignore
        hudTimeout.current = setTimeout(() => {
            // Hanya hide jika sedang playing
            if (player.playing) {
                setShowHud(false);
            }
        }, 4000); // HUD hilang otomatis setelah 4 detik
    };

    const toggleHud = () => {
        if (showHud) {
            setShowHud(false);
            if (hudTimeout.current) clearTimeout(hudTimeout.current);
        } else {
            resetHudTimer();
        }
    };

    // 3. Listeners
    useEffect(() => {
        // Reset timer saat pertama kali load
        resetHudTimer();

        const timeSub = player.addListener('timeUpdate', (event) => {
            // Update state waktu
            setCurrentTime(event.currentTime);

            // Matikan loading jika waktu sudah jalan > 0.2s
            if (event.currentTime > 0.2 && isLoading) setIsLoading(false);
        });

        const playSub = player.addListener('playingChange', (event) => {
            setIsPlaying(event.isPlaying);
            if (event.isPlaying) {
                setIsLoading(false);
                resetHudTimer(); // Mulai hitung mundur auto-hide saat play
            } else {
                setShowHud(true); // Selalu munculkan HUD saat pause
                if (hudTimeout.current) clearTimeout(hudTimeout.current); // Jangan auto-hide saat pause
            }
        });

        return () => {
            timeSub.remove();
            playSub.remove();
            if (hudTimeout.current) clearTimeout(hudTimeout.current);
        };
    }, [player, isLoading]);

    // 4. Handle Orientasi
    useEffect(() => {
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
        return () => {
            ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
        };
    }, []);

    // Actions
    const handleBack = async () => {
        if (player.playing) player.pause();
        await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
        router.back();
    };

    const togglePlayPause = () => {
        if (isPlaying) {
            player.pause();
        } else {
            player.play();
        }
        // HUD logic ditangani di listener playingChange
    };

    return (
        <View style={styles.container}>
            <StatusBar hidden />

            {/* Wrapper Touch untuk Toggle HUD */}
            <TouchableWithoutFeedback onPress={toggleHud}>
                <View style={styles.videoWrapper}>
                    <VideoView
                        style={styles.video}
                        player={player}
                        allowsFullscreen={false}
                        allowsPictureInPicture={false}
                        contentFit="contain"
                        nativeControls={false}
                    />

                    {/* === HUD OVERLAY (Conditional Rendering) === */}
                    {showHud && (
                        <View style={styles.overlay} pointerEvents="box-none">

                            {/* HEADER BAR */}
                            <LinearGradient colors={['rgba(0,0,0,0.9)', 'transparent']} style={styles.topBar}>
                                <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
                                    <Ionicons name="close-circle-outline" size={24} color="#ff4444" />
                                    <Text style={styles.backText}>TERMINATE</Text>
                                </TouchableOpacity>

                                <View style={styles.channelInfo}>
                                    <View style={[styles.liveDot, { backgroundColor: isPlaying ? '#00f0ff' : '#eba134' }]} />
                                    <Text style={styles.channelName}>
                                        {(name as string)?.toUpperCase() || "UNKNOWN_FREQ"}
                                    </Text>
                                </View>

                                <View style={styles.recBadge}>
                                    <Text style={styles.recText}>{protoInfo.type}</Text>
                                </View>
                            </LinearGradient>

                            {/* LOADING CENTER */}
                            {isLoading && (
                                <View style={styles.centerStatus}>
                                    <ActivityIndicator size="large" color="#00f0ff" />
                                    <Text style={styles.statusText}>ESTABLISHING CONNECTION...</Text>
                                    <Text style={styles.subStatus}>DECRYPTING PACKETS</Text>
                                </View>
                            )}

                            {/* CENTER PLAY BUTTON */}
                            {!isPlaying && !isLoading && (
                                <TouchableOpacity style={styles.centerPlayBtn} onPress={togglePlayPause}>
                                    <Ionicons name="play-circle" size={80} color="rgba(0, 240, 255, 0.8)" />
                                </TouchableOpacity>
                            )}

                            {/* CORNERS */}
                            <View style={[styles.corner, styles.tl]} />
                            <View style={[styles.corner, styles.tr]} />
                            <View style={[styles.corner, styles.bl]} />
                            <View style={[styles.corner, styles.br]} />

                            {/* BOTTOM BAR */}
                            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.95)']} style={styles.bottomBar}>

                                {/* Play/Pause Kecil */}
                                <View style={{flexDirection:'row', alignItems:'center'}}>
                                    <TouchableOpacity onPress={togglePlayPause} style={styles.playBtnSmall}>
                                        <Ionicons name={isPlaying ? "pause" : "play"} size={20} color="#000" />
                                    </TouchableOpacity>

                                    <View style={{marginLeft: 12}}>
                                        <Text style={styles.techTextLabel}>STATUS</Text>
                                        <Text style={[styles.techTextValue, {color: isPlaying ? '#00f0ff' : '#eba134'}]}>
                                            {isPlaying ? "STREAMING_ACTIVE" : "FEED_PAUSED"}
                                        </Text>
                                    </View>
                                </View>

                                {/* Stats */}
                                <View style={styles.statsContainer}>
                                    <View style={styles.statItem}>
                                        <Text style={styles.techTextLabel}>PROTO</Text>
                                        <Text style={styles.techTextValue}>{protoInfo.transport}</Text>
                                    </View>
                                    <View style={styles.statItem}>
                                        <Text style={styles.techTextLabel}>FORMAT</Text>
                                        <Text style={styles.techTextValue}>H.264 / 1080p</Text>
                                    </View>
                                    <View style={styles.statItem}>
                                        <Text style={styles.techTextLabel}>BUFFER</Text>
                                        <Text style={styles.techTextValue}>OPTIMAL</Text>
                                    </View>
                                </View>

                                {/* Timer */}
                                <Text style={styles.timerText}>
                                    T+{currentTime.toFixed(1)}s
                                </Text>
                            </LinearGradient>
                        </View>
                    )}
                </View>
            </TouchableWithoutFeedback>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000' },
    videoWrapper: { flex: 1, position: 'relative' }, // Penting untuk layout relative
    video: { width: '100%', height: '100%' },

    overlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'space-between', zIndex: 10 },

    topBar: {
        padding: 20, paddingTop: 30, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    },
    backBtn: {
        flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255, 68, 68, 0.1)',
        paddingVertical: 6, paddingHorizontal: 12, borderRadius: 4, borderWidth: 1, borderColor: 'rgba(255, 68, 68, 0.5)'
    },
    backText: { color: '#ff4444', fontSize: 10, fontWeight: 'bold', marginLeft: 6, letterSpacing: 1 },

    channelInfo: { flexDirection: 'row', alignItems: 'center' },
    channelName: {
        color: '#fff', fontSize: 14, fontWeight: 'bold', letterSpacing: 2,
        textShadowColor: '#00f0ff', textShadowRadius: 10,
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    },
    liveDot: { width: 6, height: 6, borderRadius: 3, marginRight: 8, shadowColor: '#fff', shadowOpacity: 0.8, shadowRadius: 5 },

    recBadge: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 2 },
    recText: { color: 'rgba(255,255,255,0.8)', fontSize: 9, fontWeight: 'bold' },

    centerStatus: {
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.6)'
    },
    centerPlayBtn: {
        position: 'absolute', top: '50%', left: '50%', transform: [{translateX: -40}, {translateY: -40}], opacity: 0.8
    },
    statusText: { color: '#00f0ff', marginTop: 16, fontSize: 12, letterSpacing: 3, fontWeight: 'bold' },
    subStatus: { color: 'rgba(0, 240, 255, 0.5)', marginTop: 4, fontSize: 10, fontFamily: 'monospace' },

    bottomBar: {
        padding: 20, paddingBottom: 25, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end'
    },

    playBtnSmall: {
        width: 32, height: 32, backgroundColor: '#00f0ff', justifyContent: 'center', alignItems: 'center', borderRadius: 2
    },
    techTextLabel: { color: 'rgba(255,255,255,0.4)', fontSize: 8, fontWeight:'bold', marginBottom: 2 },
    techTextValue: { color: '#00f0ff', fontSize: 10, fontFamily: 'monospace' },

    statsContainer: { flexDirection: 'row', gap: 20 },
    statItem: { alignItems: 'center' },

    timerText: { color: '#fff', fontSize: 14, fontFamily: 'monospace', fontWeight: 'bold' },

    corner: { position: 'absolute', width: 30, height: 30, borderColor: '#00f0ff', opacity: 0.6 },
    tl: { top: 20, left: 20, borderTopWidth: 2, borderLeftWidth: 2 },
    tr: { top: 20, right: 20, borderTopWidth: 2, borderRightWidth: 2 },
    bl: { bottom: 20, left: 20, borderBottomWidth: 2, borderLeftWidth: 2 },
    br: { bottom: 20, right: 20, borderBottomWidth: 2, borderRightWidth: 2 },
});