import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../constants/theme';

export default function OrderSuccessScreen() {
  const router = useRouter();
  const { pointsEarned } = useLocalSearchParams<{ pointsEarned?: string }>();
  const earned = pointsEarned ? parseInt(pointsEarned, 10) : 0;

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="checkmark-circle" size={80} color={theme.colors.success} />
      </View>
      <Text style={styles.title}>Užsakymas patvirtintas!</Text>
      <Text style={styles.subtitle}>
        Ačiū už pirkimą. Užsakymo patvirtinimas išsiųstas el. paštu.
      </Text>

      {earned > 0 && (
        <View style={styles.pointsBadge}>
          <Ionicons name="star" size={20} color="#F59E0B" />
          <Text style={styles.pointsText}>+{earned} lojalumo taškai!</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace('/(tabs)')}
      >
        <Text style={styles.buttonText}>Grįžti į parduotuvę</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.xl,
  },
  iconContainer: {
    marginBottom: theme.spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: theme.colors.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.md,
    lineHeight: 22,
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: theme.spacing.lg,
    gap: 8,
  },
  pointsText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#92400E',
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius,
    paddingVertical: 16,
    paddingHorizontal: 40,
    marginTop: theme.spacing.xl,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
