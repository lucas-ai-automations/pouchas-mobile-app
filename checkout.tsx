import React, { useRef } from 'react';
import { View, StyleSheet, ActivityIndicator, TouchableOpacity, Text } from 'react-native';
import { WebView } from 'react-native-webview';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../constants/theme';
import { useLoyalty } from '../context/LoyaltyContext';
import { useAuth } from '../context/AuthContext';

export default function CheckoutScreen() {
  const { url, subtotal } = useLocalSearchParams<{ url: string; subtotal: string }>();
  const router = useRouter();
  const { addPoints } = useLoyalty();
  const { user } = useAuth();
  const pointsAwarded = useRef(false);

  if (!url) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Checkout URL nerastas</Text>
      </View>
    );
  }

  const handleSuccess = async () => {
    if (pointsAwarded.current) return;
    pointsAwarded.current = true;

    let earned = 0;
    if (user && subtotal) {
      earned = Math.floor(parseFloat(subtotal) * 0.1);
      if (earned > 0) {
        await addPoints(earned, 'Užsakymas');
      }
    }

    router.replace({
      pathname: '/order-success',
      params: earned > 0 ? { pointsEarned: earned.toString() } : {},
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
          <Ionicons name="close" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Apmokėjimas</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Shopify Checkout WebView */}
      <WebView
        source={{ uri: url }}
        style={styles.webview}
        startInLoadingState
        renderLoading={() => (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={styles.loadingText}>Kraunamas apmokėjimas...</Text>
          </View>
        )}
        onNavigationStateChange={(navState) => {
          if (navState.url.includes('/thank_you') || navState.url.includes('order-confirmed')) {
            handleSuccess();
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56,
    paddingBottom: 12,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: theme.colors.text,
  },
  placeholder: {
    width: 40,
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
  },
  loadingText: {
    marginTop: theme.spacing.md,
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: theme.colors.textSecondary,
    fontSize: 16,
  },
});
