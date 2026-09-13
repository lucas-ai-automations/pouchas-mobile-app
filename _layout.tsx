import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { CartProvider } from '../context/CartContext';
import { AuthProvider } from '../context/AuthContext';
import { CaffeineProvider } from '../context/CaffeineContext';
import { LoyaltyProvider } from '../context/LoyaltyContext';
import { theme } from '../constants/theme';

export default function RootLayout() {
  return (
    <AuthProvider>
      <LoyaltyProvider>
      <CartProvider>
        <CaffeineProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: theme.colors.surface },
            headerTintColor: theme.colors.text,
            headerTitleStyle: { fontWeight: '600' },
            headerBackTitleVisible: false,
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false, title: '', headerBackTitle: '' }} />
          <Stack.Screen
            name="product/[handle]"
            options={{
              title: '',
              headerTransparent: true,
              headerBackTitle: 'Atgal',
            }}
          />
          <Stack.Screen
            name="checkout"
            options={{
              headerShown: false,
              presentation: 'modal',
            }}
          />
          <Stack.Screen
            name="order-success"
            options={{
              headerShown: false,
              gestureEnabled: false,
            }}
          />
          <Stack.Screen
            name="orders"
            options={{
              title: 'Mano užsakymai',
            }}
          />
          <Stack.Screen
            name="loyalty"
            options={{
              title: 'Lojalumo programa',
            }}
          />
          <Stack.Screen
            name="faq"
            options={{
              title: 'DUK',
            }}
          />
          <Stack.Screen
            name="notifications"
            options={{
              title: 'Pranešimai',
            }}
          />
          <Stack.Screen
            name="tracker-stats"
            options={{
              title: 'Mėnesio statistika',
            }}
          />
          <Stack.Screen
            name="login"
            options={{
              title: 'Prisijungimas',
              presentation: 'modal',
              headerBackTitle: 'Atgal',
            }}
          />
          <Stack.Screen
            name="register"
            options={{
              title: 'Registracija',
              presentation: 'modal',
              headerBackTitle: 'Atgal',
            }}
          />
        </Stack>
        </CaffeineProvider>
      </CartProvider>
      </LoyaltyProvider>
    </AuthProvider>
  );
}
