import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../constants/theme';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../services/shopify';

interface Order {
  id: string;
  orderNumber: number;
  processedAt: string;
  financialStatus: string;
  fulfillmentStatus: string;
  totalPrice: { amount: string; currencyCode: string };
  lineItems: { title: string; quantity: number }[];
}

const STOREFRONT_URL = 'https://pouchas.lt/api/2025-01/graphql.json';
const STOREFRONT_TOKEN = process.env.EXPO_PUBLIC_SHOPIFY_STOREFRONT_TOKEN ?? '';

export default function OrdersScreen() {
  const { token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const query = `
        query {
          customer(customerAccessToken: "${token}") {
            orders(first: 20, sortKey: PROCESSED_AT, reverse: true) {
              edges {
                node {
                  id
                  orderNumber
                  processedAt
                  financialStatus
                  fulfillmentStatus
                  totalPrice { amount currencyCode }
                  lineItems(first: 5) {
                    edges {
                      node { title quantity }
                    }
                  }
                }
              }
            }
          }
        }
      `;

      const response = await fetch(STOREFRONT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
        },
        body: JSON.stringify({ query }),
      });

      const { data } = await response.json();
      const edges = data?.customer?.orders?.edges || [];
      setOrders(edges.map((e: any) => ({
        ...e.node,
        lineItems: e.node.lineItems.edges.map((li: any) => li.node),
      })));
    } catch (error) {
      console.error('Užsakymų klaida:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusText = (financial: string, fulfillment: string) => {
    if (fulfillment === 'FULFILLED') return 'Išsiųstas';
    if (fulfillment === 'IN_PROGRESS') return 'Ruošiamas';
    if (financial === 'PAID') return 'Apmokėtas';
    if (financial === 'PENDING') return 'Laukiama apmokėjimo';
    return financial;
  };

  const getStatusColor = (financial: string, fulfillment: string) => {
    if (fulfillment === 'FULFILLED') return theme.colors.success;
    if (financial === 'PAID') return theme.colors.primary;
    return theme.colors.textSecondary;
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('lt-LT', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderNumber}>Užsakymas #{item.orderNumber}</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.financialStatus, item.fulfillmentStatus) + '18' }]}>
                <Text style={[styles.statusText, { color: getStatusColor(item.financialStatus, item.fulfillmentStatus) }]}>
                  {getStatusText(item.financialStatus, item.fulfillmentStatus)}
                </Text>
              </View>
            </View>

            <Text style={styles.orderDate}>{formatDate(item.processedAt)}</Text>

            {item.lineItems.map((li, i) => (
              <Text key={i} style={styles.lineItem}>
                {li.quantity}x {li.title}
              </Text>
            ))}

            <View style={styles.orderFooter}>
              <Text style={styles.totalLabel}>Suma:</Text>
              <Text style={styles.totalPrice}>
                {formatPrice(item.totalPrice.amount, item.totalPrice.currencyCode)}
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={48} color={theme.colors.textLight} />
            <Text style={styles.emptyTitle}>Užsakymų nėra</Text>
            <Text style={styles.emptyText}>Kai pateiksi užsakymą, jis bus rodomas čia</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  listContent: {
    padding: theme.spacing.md,
  },
  orderCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  orderDate: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  lineItem: {
    fontSize: 14,
    color: theme.colors.text,
    paddingVertical: 2,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  totalLabel: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  totalPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
    marginTop: theme.spacing.md,
  },
  emptyText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
});
