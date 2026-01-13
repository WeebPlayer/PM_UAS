// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Tambahkan 'm3u' ke dalam daftar aset yang dikenali
config.resolver.assetExts.push('m3u');

module.exports = config;