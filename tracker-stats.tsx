import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../constants/theme';
import { useCaffeine } from '../context/CaffeineContext';

const MONTHS_LT = [
  'Sausis', 'Vasaris', 'Kovas', 'Balandis', 'Gegužė', 'Birželis',
  'Liepa', 'Rugpjūtis', 'Rugsėjis', 'Spalis', 'Lapkritis', 'Gruodis',
];

export default function TrackerStatsScreen() {
  const { getMonthData, dailyLimit } = useCaffeine();
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const monthData = useMemo(() => getMonthData(year, month), [getMonthData, year, month]);
  const maxInMonth = Math.max(...monthData.map(d => d.total), dailyLimit);
  const daysWithData = monthData.filter(d => d.total > 0);
  const average = daysWithData.length > 0
    ? Math.round(daysWithData.reduce((s, d) => s + d.total, 0) / daysWithData.length)
    : 0;
  const maxDay = daysWithData.length > 0
    ? daysWithData.reduce((max, d) => d.total > max.total ? d : max, daysWithData[0])
    : null;
  const totalMonth = monthData.reduce((s, d) => s + d.total, 0);

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  const isCurrentMonth = year === now.getFullYear() && month === now.getMonth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Mėnesio navigacija */}
      <View style={styles.monthNav}>
        <TouchableOpacity onPress={prevMonth} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Ionicons name="chevron-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.monthTitle}>{MONTHS_LT[month]} {year}</Text>
        <TouchableOpacity
          onPress={nextMonth}
          disabled={isCurrentMonth}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name="chevron-forward"
            size={24}
            color={isCurrentMonth ? theme.colors.border : theme.colors.text}
          />
        </TouchableOpacity>
      </View>

      {/* Statistikos kortelės */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{average}</Text>
          <Text style={styles.statLabel}>Vidurkis mg/d.</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{maxDay ? maxDay.total : 0}</Text>
          <Text style={styles.statLabel}>Max dieną</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{totalMonth}</Text>
          <Text style={styles.statLabel}>Viso mg</Text>
        </View>
      </View>

      {/* Bar chart */}
      <View style={styles.chartCard}>
        <View style={styles.chart}>
          {/* Limito linija */}
          <View
            style={[
              styles.limitLine,
              { bottom: `${(dailyLimit / maxInMonth) * 100}%` },
            ]}
          >
            <Text style={styles.limitLabel}>{dailyLimit} mg</Text>
          </View>

          <View style={styles.barsContainer}>
            {monthData.map((day, i) => {
              const height = maxInMonth > 0 ? (day.total / maxInMonth) * 100 : 0;
              const isOver = day.total >= dailyLimit;
              const dayNum = i + 1;
              const isToday = isCurrentMonth && dayNum === now.getDate();

              return (
                <View key={day.date} style={styles.barColumn}>
                  <View style={styles.barWrapper}>
                    <View
                      style={[
                        styles.bar,
                        {
                          height: `${height}%`,
                          backgroundColor: isOver
                            ? theme.colors.error
                            : day.total > 0
                            ? theme.colors.primary
                            : theme.colors.border,
                        },
                      ]}
                    />
                  </View>
                  {(dayNum === 1 || dayNum % 5 === 0 || isToday) && (
                    <Text style={[styles.barLabel, isToday && styles.barLabelToday]}>
                      {dayNum}
                    </Text>
                  )}
                </View>
              );
            })}
          </View>
        </View>
      </View>

      {/* Dienų sąrašas */}
      <Text style={styles.sectionTitle}>Dienų detalės</Text>
      <View style={styles.daysList}>
        {[...monthData].reverse().map((day) => {
          if (day.total === 0) return null;
          const dayNum = parseInt(day.date.split('-')[2]);
          const isOver = day.total >= dailyLimit;
          return (
            <View key={day.date} style={styles.dayItem}>
              <Text style={styles.dayDate}>{MONTHS_LT[month].slice(0, 3)} {dayNum}</Text>
              <View style={styles.dayBarBg}>
                <View
                  style={[
                    styles.dayBarFill,
                    {
                      width: `${Math.min(day.total / dailyLimit, 1) * 100}%`,
                      backgroundColor: isOver ? theme.colors.error : theme.colors.primary,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.dayTotal, isOver && styles.dayTotalOver]}>
                {day.total} mg
              </Text>
            </View>
          );
        })}
        {daysWithData.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Šį mėnesį dar nėra duomenų</Text>
          </View>
        )}
      </View>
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
  monthNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
  },
  statsRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius,
    padding: theme.spacing.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.colors.text,
  },
  statLabel: {
    fontSize: 11,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  chartCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius,
    padding: theme.spacing.md,
  },
  chart: {
    height: 180,
    position: 'relative',
  },
  limitLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderTopColor: theme.colors.error,
    borderStyle: 'dashed',
    zIndex: 1,
  },
  limitLabel: {
    position: 'absolute',
    right: 0,
    top: -14,
    fontSize: 10,
    color: theme.colors.error,
    fontWeight: '600',
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    flex: 1,
    gap: 2,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    borderRadius: 2,
    minHeight: 1,
  },
  barLabel: {
    fontSize: 8,
    color: theme.colors.textLight,
    marginTop: 2,
  },
  barLabelToday: {
    color: theme.colors.primary,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },
  daysList: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius,
    overflow: 'hidden',
  },
  dayItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    gap: theme.spacing.sm,
  },
  dayDate: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    width: 55,
    fontWeight: '500',
  },
  dayBarBg: {
    flex: 1,
    height: 8,
    backgroundColor: theme.colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  dayBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  dayTotal: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.text,
    width: 55,
    textAlign: 'right',
  },
  dayTotalOver: {
    color: theme.colors.error,
  },
  emptyState: {
    padding: theme.spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: theme.colors.textLight,
  },
});
