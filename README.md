# XinlaTV 📺

XinlaTV is a futuristic, sci-fi themed IPTV application built with **Expo** and **React Native**. It allows users to stream television channels from M3U playlists with a sleek, high-tech interface.

## ✨ Features

- 🛸 **Cyberpunk UI**: A high-tech, futuristic interface with neon accents and sci-fi aesthetics.
- 📡 **M3U Playlist Support**: Automatically parses and loads channels from local or remote M3U files.
- 🎬 **Advanced Video Player**: Built on `expo-video`, featuring landscape locking, HUD auto-hide, and real-time protocol detection (HLS, MP4, MKV).
- 🔐 **Secure Authentication**: Integration with **Supabase Auth** for user registration and login.
- 💎 **Subscription System**: Built-in logic for free vs. premium channels with an upgrade path.
- 📱 **Cross-Platform**: Designed to work seamlessly on Android and iOS.

## 🚀 Tech Stack

- **Framework**: [Expo](https://expo.dev/) (SDK 54)
- **UI Components**: React Native, [Lucide Icons](https://lucide.dev/), [Expo Vector Icons](https://icons.expo.fyi/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Database/Auth**: [Supabase](https://supabase.com/)
- **Styling**: React Native StyleSheet, [Tailwind Merge](https://www.npmjs.com/package/tailwind-merge) (utility support)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)

## 🛠️ Getting Started

### Prerequisites

- Node.js (Latest LTS)
- npm or yarn
- Expo Go app on your mobile device (for testing)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/XinlaTV.git
   cd XinlaTV
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file (or set them in your environment) with your Supabase credentials:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Add your Playlist**:
   Place your `playlist.m3u` file in the `assets/` directory.

### Running the App

Start the development server:
```bash
npm start
```
Use the Expo Go app to scan the QR code and launch the application.

## 📂 Project Structure

```text
├── app/               # Expo Router pages (Main, Auth, Player)
├── assets/            # Static assets (Images, M3U Playlists)
├── components/        # Reusable Sci-Fi UI components
├── constants/         # App constants and theme colors
├── hooks/             # Custom React hooks
├── lib/               # Third-party library configurations (Supabase)
├── store/             # Zustand state stores (Auth, Subscription)
├── utils/             # Helper functions (M3U Parser)
└── package.json       # Project dependencies and scripts
```

## 📜 License

This project is private and for educational purposes.

---
*Built with ⚡ by the XinlaTV Team.*
