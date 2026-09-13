import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../constants/theme';
import { useLoyalty, LOYALTY_TIERS, LoyaltyTier } from '../context/LoyaltyContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'expo-router';

const TIER_COLORS = [
  { bg: '#E8F5E9', accent: '#2E7D32', icon: 'star-outline' as const },
  { bg: '#E3F2FD', accent: '#1565C0', icon: 'star-half-outline' as const },
  { bg: '#FFF3E0', accent: '#E65100', icon: 'star' as const },
];

export default function LoyaltyScreen() {
  const { user } = useAuth();
  const { points, history, redeemPoints, getNextTier } = useLoyalty();
  const { cart, applyDiscount } = useCart();
  const router = useRouter();
  const [redeeming, setRedeeming] = useState(false);

  if (!user) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIconCircle}>
          <Ionicons name="star-outline" size={40} color={theme.colors.textLight} />
        </View>
        <Text style={styles.emptyTitle}>Prisijunk ir rink taškus!</Text>
        <Text style={styles.emptySubtitle}>
          Prisijungę prie paskyros galėsite kaupti lojalumo taškus ir gauti nuolaidas.
        </Text>
        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.loginButtonText}>Prisijungti</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const nextTier = getNextTier();

  const handleRedeem = async (tier: LoyaltyTier) => {
    if (!cart || cart.lines.length === 0) {
      Alert.alert(
        'Krepšelis tuščias',
        'Pridėk produktų į krepšelį, kad galėtum panaudoti nuolaidą.'
      );
      return;
    }

    Alert.alert(
      `Panaudoti ${tier.discount}% nuolaidą?`,
      `Bus naudojami ${tier.points} taškai. Nuolaida bus pritaikyta jūsų krepšeliui.`,
      [
        { text: 'Atšaukti', style: 'cancel' },
        {
          text: 'Panaudoti',
          onPress: async () => {
            setRedeeming(true);
            try {
              await redeemPoints(tier);
              await applyDiscount(tier.code);
              Alert.alert(
                'Nuolaida pritaikyta!',
                `${tier.discount}% nuolaida sėkmingai pritaikyta jūsų krepšeliui.`,
                [
                  { text: 'Gerai' },
                  { text: 'Į krepšelį', onPress: () => router.push('/(tabs)/cart') },
                ]
              );
            } catch {
              Alert.alert('Klaida', 'Nepavyko pritaikyti nuolaidos. Bandykite dar kartą.');
            } finally {
              setRedeeming(false);
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Points balance */}
      <View style={styles.balanceCard}>
        <View style={styles.balanceIconCircle}>
          <Ionicons name="star" size={28} color="#F59E0B" />
        </View>
        <Text style={styles.balanceNumber}>{points}</Text>
        <Text style={styles.balanceLabel}>Lojalumo taškai</Text>
        {nextTier && (
          <View style={styles.nextTierBadge}>
            <Text style={styles.nextTierText}>
              Dar {nextTier.points - points} iki {nextTier.discount}% nuolaidos
            </Text>
          </View>
        )}
      </View>

      {/* Tier cards */}
      <Text style={styles.sectionTitle}>Nuolaidos lygiai</Text>
      {LOYALTY_TIERS.map((tier, index) => {
        const colors = TIER_COLORS[index];
        const canRedeem = points >= tier.points;
        const progress = Math.min(points / tier.points, 1);

        return (
          <View key={tier.discount} style={[styles.tierCard, { borderLeftColor: colors.accent }]}>
            <View style={styles.tierHeader}>
              <View style={[styles.tierIconCircle, { backgroundColor: colors.bg }]}>
                <Ionicons name={colors.icon} size={20} color={colors.accent} />
              </View>
              <View style={styles.tierInfo}>
                <Text style={styles.tierDiscount}>{tier.discount}% nuolaida</Text>
                <Text style={styles.tierPoints}>
                  {canRedeem
                    ? 'Galite panaudoti!'
                    : `${points} / ${tier.points} taškų`}
                </Text>
              </View>
              {canRedeem ? (
                <TouchableOpacity
                  style={[styles.redeemButton, { backgroundColor: colors.accent }]}
                  onPress={() => handleRedeem(tier)}
                  disabled={redeeming}
                >
                  {redeeming ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text style={styles.redeemButtonText}>Panaudoti</Text>
                  )}
                </TouchableOpacity>
              ) : (
                <View style={styles.lockedBadge}>
                  <Ionicons name="lock-closed" size={14} color={theme.colors.textLight} />
                </View>
              )}
            </View>
            <View style={styles.tierProgressBg}>
              <View
                style={[
                  styles.tierProgressFill,
                  {
                    width: `${progress * 100}%`,
                    backgroundColor: canRedeem ? colors.accent : theme.colors.textLight,
                  },
                ]}
              />
            </View>
          </View>
        );
      })}

      {/* How it works */}
      <Text style={styles.sectionTitle}>Kaip veikia?</Text>
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <View style={[styles.infoStep, { backgroundColor: '#E8F5E9' }]}>
            <Text style={[styles.infoStepText, { color: '#2E7D32' }]}>1</Text>
          </View>
          <View style={styles.infoTextBlock}>
            <Text style={styles.infoTitle}>Pirkite produktus</Text>
            <Text style={styles.infoDesc}>
              Už kiekvieną išleistą €10 gausite 1 lojalumo tašką.
            </Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <View style={[styles.infoStep, { backgroundColor: '#E3F2FD' }]}>
            <Text style={[styles.infoStepText, { color: '#1565C0' }]}>2</Text>
          </View>
          <View style={styles.infoTextBlock}>
            <Text style={styles.infoTitle}>Kaupkite taškus</Text>
            <Text style={styles.infoDesc}>
              Kuo daugiau taškų sukaupsite, tuo didesnę nuolaidą galėsite gauti.
            </Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <View style={[styles.infoStep, { backgroundColor: '#FFF3E0' }]}>
            <Text style={[styles.infoStepText, { color: '#E65100' }]}>3</Text>
          </View>
          <View style={styles.infoTextBlock}>
            <Text style={styles.infoTitle}>Gaukite nuolaidą</Text>
            <Text style={styles.infoDesc}>
              Pasirinkite nuolaidos lygį ir ji bus automatiškai pritaikyta jūsų krepšeliui.
            </Text>
          </View>
        </View>
      </View>

      {/* Tier value comparison */}
      <View style={styles.infoCard}>
        <Text style={[styles.infoTitle, { marginBottom: 8 }]}>Apsimoka kaupti!</Text>
        <Text style={styles.infoDesc}>
          • 15 taškų → 10% (1.5 taško už 1%){'\n'}
          • 25 taškų → 20% (1.25 taško už 1%){'\n'}
          • 35 taškų → 30% (1.17 taško už 1%)
        </Text>
        <Text style={[styles.infoDesc, { marginTop: 8, fontStyle: 'italic' }]}>
          Aukštesni lygiai suteikia geresnę vertę!
        </Text>
      </View>

      {/* History */}
      {history.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Istorija</Text>
          <View style={styles.historyList}>
            {[...history].reverse().slice(0, 20).map((entry) => {
              const date = new Date(entry.timestamp);
              const dateStr = date.toLocaleDateString('lt-LT', {
                month: 'long',
                day: 'numeric',
              });
              const isEarned = entry.type === 'earned';

              return (
                <View key={entry.id} style={styles.historyItem}>
                  <View
                    style={[
                      styles.historyDot,
                      { backgroundColor: isEarned ? theme.colors.success : theme.colors.error },
                    ]}
                  />
                  <View style={styles.historyInfo}>
                    <Text style={styles.historyDesc}>{entry.description}</Text>
                    <Text style={styles.historyDate}>{dateStr}</Text>
                  </View>
                  <Text
                    style={[
                      styles.historyPoints,
                      { color: isEarned ? theme.colors.success : theme.colors.error },
                    ]}
                  >
                    {isEarned ? '+' : '-'}{entry.points}
                  </Text>
                </View>
              );
            })}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
    paddingBottom: 40,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.xl,
  },
  emptyIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.border + '80',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
    lineHeight: 20,
  },
  loginButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius,
    paddingVertical: 14,
    paddingHorizontal: 40,
    marginTop: theme.spacing.lg,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  // Balance card
  balanceCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: theme.spacing.lg,
    alignItems: 'center',
  },
  balanceIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
  balanceNumber: {
    fontSize: 48,
    fontWeight: '800',
    color: theme.colors.text,
  },
  balanceLabel: {
    fontSize: 15,
    color: theme.colors.textSecondary,
    fontWeight: '500',
    marginTop: -4,
  },
  nextTierBadge: {
    backgroundColor: theme.colors.primaryLight,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginTop: theme.spacing.md,
  },
  nextTierText: {
    fontSize: 13,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  // Section
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },
  // Tier cards
  tierCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderLeftWidth: 4,
  },
  tierHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  tierIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierInfo: {
    flex: 1,
  },
  tierDiscount: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  tierPoints: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  redeemButton: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    minWidth: 90,
    alignItems: 'center',
  },
  redeemButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  lockedBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tierProgressBg: {
    height: 4,
    backgroundColor: theme.colors.border,
    borderRadius: 2,
    marginTop: theme.spacing.sm,
    overflow: 'hidden',
  },
  tierProgressFill: {
    height: '100%',
    borderRadius: 2,
  },
  // Info card
  infoCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  infoStep: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoStepText: {
    fontSize: 14,
    fontWeight: '800',
  },
  infoTextBlock: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.text,
  },
  infoDesc: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    lineHeight: 19,
    marginTop: 2,
  },
  // History
  historyList: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius,
    overflow: 'hidden',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    gap: theme.spacing.sm,
  },
  historyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  historyInfo: {
    flex: 1,
  },
  historyDesc: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  historyDate: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  historyPoints: {
    fontSize: 15,
    fontWeight: '700',
  },
});
