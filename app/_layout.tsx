import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      // Hide the splash screen after the fonts have loaded or an error occurred
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Prevent rendering until the font has loaded or an error was returned
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="auth/login" />
        <Stack.Screen name="auth/register" />
        <Stack.Screen name="driver/dashboard" />
        <Stack.Screen name="operator/dashboard" />
        <Stack.Screen name="admin/dashboard" />
        <Stack.Screen name="passenger/dashboard" />
        
        {/* Admin Pages */}
        <Stack.Screen name="admin/manage-users" />
        <Stack.Screen name="admin/manage-fleet" />
        <Stack.Screen name="admin/manage-routes" />
        <Stack.Screen name="admin/reports" />
        <Stack.Screen name="admin/analytics" />
        <Stack.Screen name="admin/security" />

        {/* Operator Pages */}
        <Stack.Screen name="operator/live-map" />
        <Stack.Screen name="operator/manage-drivers" />
        
        {/* Driver Pages */}
        <Stack.Screen name="driver/chat" />

        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
