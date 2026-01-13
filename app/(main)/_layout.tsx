import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import SideBar from '@/components/sidebar';
import { Ionicons } from '@expo/vector-icons';

export default function MainLayout() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Drawer
                drawerContent={(props) => <SideBar {...props} />}
                screenOptions={{
                    headerShown: false, // <--- INI KUNCINYA (Matikan Header Bawaan)
                    drawerStyle: { backgroundColor: '#09090b', width: 280 },
                    drawerActiveBackgroundColor: '#1a1a1d',
                    drawerActiveTintColor: '#fff',
                    drawerInactiveTintColor: '#666',
                    // @ts-ignore
                    sceneContainerStyle: { backgroundColor: '#000' },
                    drawerType: 'slide',
                }}
            >
                <Drawer.Screen
                    name="index"
                    options={{
                        drawerLabel: 'CHANNEL LIST',
                        drawerIcon: ({color}) => <Ionicons name="list" size={22} color={color}/>
                    }}
                />
                <Drawer.Screen
                    name="subscribe"
                    options={{
                        drawerLabel: 'UPGRADE PACKAGE',
                        drawerIcon: ({color}) => <Ionicons name="cart" size={22} color={color}/>
                    }}
                />
            </Drawer>
        </GestureHandlerRootView>
    );
}