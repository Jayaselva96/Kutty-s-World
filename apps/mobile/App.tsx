import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { CONTENT_CATEGORIES } from '@kutty-world/shared-content';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.badge}>Tamil • English • Ages 1–6</Text>
        <Text style={styles.title}>Kutty&apos;s World</Text>
        <Text style={styles.tagline}>Little Hearts, Big Discoveries!</Text>
        <Text style={styles.subtitle}>குட்டி உலகம் — Phase 1 Mobile Scaffold</Text>
      </View>
      <View style={styles.grid}>
        {CONTENT_CATEGORIES.map((cat) => (
          <View key={cat.id} style={styles.card}>
            <Text style={styles.cardTitle}>{cat.labelEn}</Text>
            <Text style={styles.cardSub}>{cat.labelTa}</Text>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF9', padding: 20 },
  header: { alignItems: 'center', marginVertical: 20 },
  badge: { fontSize: 12, color: '#1F9D8E', fontWeight: '700', marginBottom: 8 },
  title: { fontSize: 30, fontWeight: '800', color: '#1F2937' },
  tagline: { fontSize: 14, fontWeight: '600', color: '#1F9D8E', marginTop: 2 },
  subtitle: { fontSize: 15, color: '#FF7A59', marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 },
  card: {
    width: '47%',
    backgroundColor: '#E6F4FF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1F2937' },
  cardSub: { fontSize: 13, color: '#1F9D8E', marginTop: 4 },
});
