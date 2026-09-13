import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../constants/theme';

const FAQ_ITEMS = [
  {
    question: 'Kas yra Energy Pouchas?',
    answer: 'Energy Pouchas – tai maža, diskretiška pagalvėlė, pripildyta kofeino ir kitų energiją suteikiančių ingredientų. Ji dedama po viršutine lūpa, kur kofeinas absorbuojamas per gleivinę tiesiai į kraujotaką.',
  },
  {
    question: 'Kaip vartoti kofeino paketėlį?',
    answer: 'Išimkite vieną paketėlį iš dėžutės, įdėkite po viršutine lūpa ir palaukite 5–30 minučių. Kofeinas absorbuojamas per gleivinę – greičiau nei geriant kavą.',
  },
  {
    question: 'Kiek kofeino yra viename paketėlyje?',
    answer: 'Priklauso nuo brando: Iceberg – 150mg, Glick – 100mg, Camo – 77mg, Niccos – 75mg, R4VE – 50mg. 75mg kofeino prilygsta vienai 250ml energetinio gėrimo skardinei.',
  },
  {
    question: 'Ar tai saugu?',
    answer: 'Taip, kofeino paketėliai yra saugūs vartoti suaugusiems. Rekomenduojama neviršyti 400mg kofeino per dieną (apie 4–5 paketėlius, priklausomai nuo stiprumo).',
  },
  {
    question: 'Kiek trunka pristatymas?',
    answer: 'Pristatymas Lietuvoje užtrunka 1–3 darbo dienas. Užsakymai apdorojami per 24 valandas darbo dienomis.',
  },
  {
    question: 'Ar galiu grąžinti produktą?',
    answer: 'Taip, neatidarytas prekes galite grąžinti per 14 dienų nuo gavimo. Susisiekite su mumis el. paštu info@pouchas.lt.',
  },
  {
    question: 'Kokie mokėjimo būdai priimami?',
    answer: 'Priimame Apple Pay, Google Pay, Mastercard, Visa, Swedbank, SEB, Revolut ir kitus populiarius mokėjimo būdus.',
  },
];

export default function FaqScreen() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Dažnai užduodami klausimai</Text>

      {FAQ_ITEMS.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.faqItem}
          onPress={() => setExpanded(expanded === index ? null : index)}
          activeOpacity={0.7}
        >
          <View style={styles.questionRow}>
            <Text style={styles.question}>{item.question}</Text>
            <Ionicons
              name={expanded === index ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={theme.colors.textSecondary}
            />
          </View>
          {expanded === index && (
            <Text style={styles.answer}>{item.answer}</Text>
          )}
        </TouchableOpacity>
      ))}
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
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  faqItem: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  questionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  question: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.text,
    marginRight: theme.spacing.sm,
  },
  answer: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    lineHeight: 22,
    marginTop: theme.spacing.sm,
  },
});
