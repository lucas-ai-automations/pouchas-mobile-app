import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { theme } from '../constants/theme';

export default function NotificationsScreen() {
  const [orderShipping, setOrderShipping] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pranešimų nustatymai</Text>

      <View style={styles.section}>
        <View style={styles.row}>
          <View style={styles.rowText}>
            <Text style={styles.label}>Užsakymo siuntimas</Text>
            <Text style={styles.description}>
              Gauk pranešimą kai tavo užsakymas yra išsiųstas
            </Text>
          </View>
          <Switch
            value={orderShipping}
            onValueChange={setOrderShipping}
            trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            thumbColor="#fff"
          />
        </View>
      </View>

      <Text style={styles.note}>
        Pranešimai bus siunčiami tik apie užsakymų siuntimą.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.md,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  section: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
  },
  rowText: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
  },
  description: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  note: {
    fontSize: 13,
    color: theme.colors.textLight,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
});
