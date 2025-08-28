// src/components/trees/TreeCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Tree } from '../../../types/tree';
import { Colors } from '../../../utils/colors';

interface Props {
  tree: Tree;
}

export default function TreeCard({ tree }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{tree.name}</Text>
      <Text style={styles.scientificName}>{tree.scientificName}</Text>
      <Text style={styles.info}>Mejor temporada: {tree.bestPlantingSeason}</Text>
      <Text style={styles.info}>Riego: {tree.wateringFrequency}</Text>
      <Text style={styles.info}>Sol: {tree.sunlight}</Text>
      <Text style={styles.info}>Suelo: {tree.soilType}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardBackground,
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3, // Android
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  scientificName: {
    fontSize: 14,
    fontStyle: 'italic',
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  info: {
    fontSize: 14,
    color: Colors.text,
  },
});
