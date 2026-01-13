import { Asset } from 'expo-asset';
// PERUBAHAN UTAMA DI SINI: Pakai '/legacy'
import * as FileSystem from 'expo-file-system/legacy';

export interface Channel {
    id: string;
    name: string;
    url: string;
    isLocked: boolean;
}

const FREE_CHANNEL_LIMIT = 3;

export const loadAndParseM3U = async (): Promise<Channel[]> => {
    try {
        // 1. Load file dari Assets
        // Pastikan path '../assets/playlist.m3u' sesuai dengan struktur foldermu
        // Jika utils ada di src/utils, maka pathnya require('../../assets/playlist.m3u')
        const asset = Asset.fromModule(require('../assets/playlist.m3u'));

        await asset.downloadAsync();

        if (!asset.localUri) {
            console.error("Asset loaded but has no local URI");
            return [];
        }

        // 2. Baca isi file (Menggunakan Legacy API yang support readAsStringAsync)
        const content = await FileSystem.readAsStringAsync(asset.localUri);

        // 3. Parsing Logic
        const lines = content.split('\n');
        const channels: Channel[] = [];
        let currentChannel: Partial<Channel> = {};

        lines.forEach((line) => {
            const cleanLine = line.trim();

            if (cleanLine.startsWith('#EXTINF:')) {
                const parts = cleanLine.split(',');
                const name = parts[parts.length - 1]?.trim() || "Unknown Channel";
                currentChannel = { name };

            } else if (cleanLine.startsWith('http')) {
                if (currentChannel.name) {
                    const index = channels.length;
                    channels.push({
                        id: `ch-${index}`,
                        name: currentChannel.name,
                        url: cleanLine,
                        isLocked: index >= FREE_CHANNEL_LIMIT
                    });
                    currentChannel = {};
                }
            }
        });

        return channels;
    } catch (error) {
        console.error("CRITICAL PARSER ERROR:", error);
        return [];
    }
};