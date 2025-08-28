// TreeList.tsx
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { Tree } from '../../types/tree';
import TreeCard from './TreeCard';

interface Props {
  trees: Tree[];
}

export default function TreeList({ trees }: Props) {
  return (
    <FlatList
      data={trees}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <TreeCard tree={item} />}
      contentContainerStyle={styles.listContainer}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    paddingBottom: 8,
  },
});
