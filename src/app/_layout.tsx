import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="nova-senha" />
        <Stack.Screen name="senha-trocada" />
        <Stack.Screen name="perfil" />
      </Stack>
    </SafeAreaProvider>
  );
}
